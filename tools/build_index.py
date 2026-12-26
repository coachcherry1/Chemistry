"""Build the master searchable index (index.html) for everything in this repo.

    python3 tools/build_index.py

Every item gets a course, a topic (textbook chapter) and one or more subtopics (textbook sections) from
content/taxonomy.json. Items: questions (multiple choice and free response), molecules, simulations.
Page layout lives in tools/index_template.html. To index a new collection, add a loader that yields items from
make_item() and list it in LOADERS.
"""
import os, re, glob, json, html, urllib.parse
from collections import Counter

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
MOL = 'organic-chemistry/nomenclature/molecule-database/'
SNE = 'organic-chemistry/substitution-elimination/problem-bank/'
QZ = 'organic-chemistry/acids-bases/acids-bases-quiz/'
BANK = 'organic-chemistry/question-bank/'
TAX = json.load(open(os.path.join(ROOT, 'content', 'taxonomy.json'), encoding='utf-8'))['organic']
SEC_LABEL = {s['id']: s['label'] for t in TAX for s in t['sections']}
COURSE_LABEL = {'organic': 'Organic Chemistry', 'honors': 'Honors Chemistry', 'ap': 'AP Chemistry', 'sb': 'Science Bowl'}
CLASS_DIR = {'organic-chemistry': 'organic', 'chemistry': 'honors', 'ap-chemistry': 'ap', 'science-bowl': 'sb'}
GEN_TOPIC = {'imfs': 'Intermolecular Forces', 'high-school': 'Practice activity (all categories)'}


def load(rel):
    return json.load(open(os.path.join(ROOT, rel), encoding='utf-8'))


def clean(t):
    return re.sub(r'\s+', ' ', (t or '').replace('\u2014', ' - ')).strip()


def make_item(**kw):
    secs = kw.pop('secs', [])
    bad = [s for s in secs if s not in SEC_LABEL]
    assert not bad, f"unknown section ids {bad} in {kw.get('id')}"
    it = dict(dl=0, id='', k='', f='', c='organic', s=secs, n='', sub='', b='', a='', w='', o=None, oa='', im='', am='', l='', z='', m={}, x='', ed=None, fl=None)
    it.update(kw)
    if not it.get('tp'):
        it['tp'] = sorted({s.split('.')[0] for s in secs}, key=lambda v: (v == 'X', int(v) if v.isdigit() else 99))
    return it


# ----------------------------------------------------------------------------- taxonomy mapping
QUIZ_SECS = {'Atom': ['3.4.1'], 'Resonance': ['3.4.2'], 'Induction': ['3.4.3'], 'Orbitals': ['3.4.4'],
             'Competing factors': ['3.4.5'], 'Equilibrium': ['3.6'], 'Nomenclature': ['4.2']}
QUIZ_EXTRA = {'Q09': ['2.8'], 'Q10': ['2.8'], 'Q28': ['3.2']}
MOL_SECS = {'alkane': ['4.2'], 'alkene': ['8.3'], 'alkyne': ['9.2']}   # other classes: functional-group recognition
SIM_SECS = {'arrow-pushing-scorm': ['6.7', '6.8', '6.9', '6.10'],
            'substitution-elimination-scorm': ['7.3', '7.5', '7.7', '7.8', '7.9'],
            'chirality-scorm': ['5.3', '5.5', '5.6'], 'chirality-no-meso-scorm': ['5.3', '5.5'],
            'newman-projections-scorm': ['4.6', '4.7', '4.8'], 'newman-projections-qualitative-scorm': ['4.6', '4.7', '4.8'],
            'cyclohexane-chairs-scorm': ['4.10', '4.11', '4.12', '4.13', '4.14'],
            'ir-spectroscopy-scorm': ['X.1'], 'ms-spectrometry-scorm': ['X.2'], 'nmr-intro-scorm': ['X.3'],
            'ir-ms-combined-scorm': ['X.1', 'X.2'], 'ir-nmr-combined-scorm': ['X.1', 'X.3'],
            'carbocation-additions-scorm': ['8.5', '8.6'],
            'alkenes-addition-scorm': ['8.1', '8.2', '8.3', '8.4'],
            'bridged-additions-scorm': ['8.7', '8.10', '8.11'],
            'onestep-additions-scorm': ['8.8', '8.9', '8.12', '8.13'],
            'synthesis-additions-scorm': ['8.14', '8.15'],
            'review-additions-scorm': ['7.9', '8.14']}


def mech_secs(mech):
    toks = set(re.findall(r'SN1|SN2|E1|E2', mech or ''))
    out = []
    if 'SN2' in toks: out.append('7.3')
    if 'SN1' in toks or 'E1' in toks: out.append('7.8')
    if 'E2' in toks: out.append('7.5')
    return out or ['7.9']


def problem_secs(p):
    t, m = p['type'], p['mechanism']
    fixed = {'Regiochemistry of elimination': ['7.7', '7.6'], 'Carbocation rearrangement': ['7.8', '6.11'],
             'Elimination (E1)': ['7.8'], 'Functional group conversion': ['7.10', '7.11'], 'Synthesis design': ['7.11', '7.3'],
             'Intramolecular substitution': ['7.3'], 'Nucleophile strength': ['7.4'], 'Substrate reactivity': ['7.3', '7.8'],
             'Leaving groups': ['7.1', '7.3'], 'Solvent effects': ['7.12'], 'Classify the substrate': ['7.9'],
             'What went wrong': ['7.9'], 'Compare two conditions': ['7.9'], 'Which reacts faster?': ['7.3', '7.8']}
    if t in fixed:
        return fixed[t]
    if t == 'Stereochemistry':
        return {'SN2': ['7.3', '5.3'], 'SN1': ['7.8', '5.3'], 'E2': ['7.7']}.get(m, mech_secs(m))
    if t == 'Draw the mechanism':
        return mech_secs(m) + ['6.10']
    if t == 'Energy diagrams':
        return ['6.6'] + mech_secs(m)
    return mech_secs(m)


# ----------------------------------------------------------------------------- loaders
def molecules():
    for r in load(MOL + 'molecules.json'):
        secs = list(MOL_SECS.get(r['class'], ['2.3']))
        if r['ez_isomer']:
            secs.append('5.11')
        yield make_item(id=r['id'], k='molecule', f='Molecule', secs=secs, n=r['name'],
                        sub=' · '.join(x for x in (r['name_classic'] if r['name_classic'] != r['name'] else '', r['common_name'], r['formula']) if x),
                        im=MOL + r['image'], m={'Class': r['class'] + (f" ({r['subclass']})" if r['subclass'] else ''), 'SMILES': r['smiles'],
                                               'Formula': r['formula'], 'Mol. weight': r['mol_weight'], 'Carbons': r['carbons'],
                                               'Stereocenters (unspecified)': r['stereocenters']},
                        x=' '.join(str(v) for v in r.values()))


def problems():
    for p in load(SNE + 'problems.json'):
        yield make_item(id=p['id'], k='question', f='Free response', secs=problem_secs(p), n=p['type'], sub=p['mechanism'], dl=int(p['difficulty']),
                        b=p['question'], a=p['answer'], w=p['explanation'], im=SNE + p['question_image'] if p['question_image'] else '',
                        am=SNE + p['answer_image'] if p['answer_image'] else '', m={'Source': p['source']},
                        ed={'question': p['question'], 'answer': p['answer'], 'explanation': p['explanation']},
                        fl=[['question', 'Question'], ['answer', 'Answer'], ['explanation', 'Explanation']],
                        x=' '.join(str(p[k]) for k in ('id', 'type', 'mechanism', 'question', 'answer', 'explanation')))


def quiz():
    for q in load(QZ + 'questions.json'):
        secs = QUIZ_SECS[q['topic']] + QUIZ_EXTRA.get(q['id'], [])
        opts = [dict(t=o['type'], v=(QZ + o['value']) if o['type'] == 'img' else o['value']) for o in q['options']]
        texts = [o['value'] if o['type'] == 'text' else None for o in q['options']]
        yield make_item(id=q['id'], k='question', f='Multiple choice', secs=secs, n=f"{q['topic']} · {q['level']}", b=q['stem'],
                        o=opts, oa=q['answer'], w=q['why'], dl=int(q.get('difficulty', 2)), im=(QZ + q['stem_image']) if q['stem_image'] else '',
                        ed={'stem': q['stem'], 'options': texts, 'why': q['why']},
                        fl=[['stem', 'Question'], ['options', 'Choices'], ['why', 'Explanation']],
                        x=' '.join([q['id'], q['topic'], q['level'], q['stem'], q['why']] + [t for t in texts if t]))


def _title(path):
    m = re.search(r'<title>(.*?)</title>', open(path, encoding='utf-8', errors='ignore').read(8000), re.S | re.I)
    return clean(html.unescape(m.group(1))) if m else ''


def _human(name):
    return GEN_TOPIC.get(name) or re.sub(r'[-_]+', ' ', name).strip().title()


def simulations():
    desc = {}
    cm = os.path.join(ROOT, 'CLAUDE.md')
    if os.path.exists(cm):
        for path, text in re.findall(r'^\| `([^`]+/)` \| (.+?) \|$', open(cm, encoding='utf-8').read(), re.M):
            desc[path] = clean(text)
    for idx in sorted(glob.glob(os.path.join(ROOT, '*', '*', '*', 'src', 'index.html'))):
        rel = os.path.relpath(idx, ROOT).replace(os.sep, '/')
        cls, topic, pkg = rel.split('/')[:3]
        if cls not in CLASS_DIR:
            continue
        course = CLASS_DIR[cls]
        pkgdir = f'{cls}/{topic}/{pkg}/'
        zips = sorted(glob.glob(os.path.join(ROOT, pkgdir, 'dist', '*.zip')))
        title = _title(idx)
        title = title if len(title) > 2 else _human(pkg)
        yield make_item(id=pkg, k='sim', f='Simulation', c=course, secs=SIM_SECS.get(pkg, []) if course == 'organic' else [],
                        tp=None if course == 'organic' else [_human(topic)], n=title, sub=desc.get(pkgdir, ''),
                        l=urllib.parse.quote(rel), z=urllib.parse.quote(os.path.relpath(zips[-1], ROOT).replace(os.sep, '/')) if zips else '',
                        m={'Folder': pkgdir, 'Kind': 'SCORM activity (web version)'}, x=' '.join([pkg, title, desc.get(pkgdir, ''), topic]))
    n = 0
    for f in sorted(glob.glob(os.path.join(ROOT, 'to-merge', '**', '*.html'), recursive=True)):
        rel = os.path.relpath(f, ROOT).replace(os.sep, '/')
        parts = rel.split('/')
        if len(parts) < 4:
            continue
        n += 1
        course_name, topic, act = parts[1], parts[2], parts[3]
        course = {'Honors Chemistry': 'honors', 'AP Chemistry': 'ap', 'Organic Chemistry': 'organic'}.get(course_name, 'honors')
        title = _title(f)
        title = title if len(title) > 2 else _human(os.path.splitext(act)[0])
        secs = ['2.3'] if course == 'organic' and topic == 'Functional Groups' else []
        yield make_item(id=f'TM{n:03d}', k='sim', f='Simulation', c=course, secs=secs, tp=None if course == 'organic' else [topic], n=title,
                        sub='Teacher simulation', l=urllib.parse.quote(rel), m={'Folder': '/'.join(parts[:-1]) + '/', 'File': parts[-1]},
                        x=' '.join([act, title, topic, course_name]))


def bank():
    path = os.path.join(ROOT, BANK, 'questions.json')
    if not os.path.exists(path):
        return
    for q in json.load(open(path, encoding='utf-8')):
        mc = q['fmt'] == 'MC'
        base = dict(id=q['id'], k='question', f='Multiple choice' if mc else 'Free response', secs=q['s'], dl=int(q['d']),
                    n=SEC_LABEL[q['s'][0]], im=BANK + q['im'] if q.get('im') else '')
        if mc:
            opts = [dict(t=o['t'], v=BANK + o['v'] if o['t'] == 'img' else o['v']) for o in q['o']]
            texts = [o['v'] if o['t'] == 'text' else None for o in q['o']]
            yield make_item(**base, b=q['stem'], o=opts, oa=q['a'], w=q['why'], ed={'stem': q['stem'], 'options': texts, 'why': q['why']},
                            fl=[['stem', 'Question'], ['options', 'Choices'], ['why', 'Explanation']],
                            x=' '.join([q['id'], q['stem'], q['why']] + [t for t in texts if t]))
        else:
            yield make_item(**base, b=q['stem'], a=q['a'], w=q['why'], am=BANK + q['am'] if q.get('am') else '',
                            ed={'question': q['stem'], 'answer': q['a'], 'explanation': q['why']},
                            fl=[['question', 'Question'], ['answer', 'Answer'], ['explanation', 'Explanation']],
                            x=' '.join([q['id'], q['stem'], q['a'], q['why']]))


AP_BANK = 'ap-chemistry/question-bank/'


def ap_bank():
    """released AP Chemistry free-response questions, 2015 to 2026, shown as the printed page (image) with a search text"""
    path = os.path.join(ROOT, AP_BANK, 'questions.json')
    if not os.path.exists(path):
        return
    for q in json.load(open(path, encoding='utf-8')):
        yield make_item(id=q['id'], k='question', f='Free response', c='ap', tp=q['units'], dl=int(q['d']), n=q['title'], b='', a=q['a'],
                        im=AP_BANK + q['im'], x=' '.join([q['id'], str(q['year']), 'AP released free response', q['title'], clean(q['text'])] + q['units']))


SB_BANK = 'science-bowl/question-bank/'
SB_SIM = 'science-bowl/high-school/science-bowl-practice-scorm/src/index.html'
SUBS = dict(zip('0123456789+-\u2212', '₀₁₂₃₄₅₆₇₈₉₊₋₋'))
SUPS = dict(zip('0123456789+-\u2212', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻'), th='ᵗʰ')


def plain(t):
    """the Science Bowl bank's HTML (sub and sup only) as plain text; build.js turns an edited line back with unplain()"""
    def small(table, mark):
        return lambda m: table.get(m.group(1)) or (''.join(table[c] for c in m.group(1)) if all(c in table for c in m.group(1))
                          else mark + (m.group(1) if re.fullmatch(r'\w+', m.group(1)) else '(' + m.group(1) + ')'))
    t = re.sub(r'<sub>(.*?)</sub>', small(SUBS, '_'), t)
    t = re.sub(r'<sup>(.*?)</sup>', small(SUPS, '^'), t)
    return html.unescape(re.sub(r'<[^>]+>', '', t))


def science_bowl():
    """National Science Bowl sample questions (DOE, public domain) with the feedback written for the practice activity"""
    path = os.path.join(ROOT, SB_BANK, 'questions.json')
    if not os.path.exists(path):
        return
    for q in json.load(open(path, encoding='utf-8')):
        mc = q['kind'] == 'mc'
        stem = plain(q['stem'])
        ed = {'question': stem, 'stem': stem, 'answer': plain(q['answer']), 'clue': plain(q['clue']), 'explanation': plain(q['why'])}
        ed['why'] = ed['explanation']
        lines = []                                                # [field, what it answers]: one per feedback line
        opts = [plain(o) for o in q.get('options') or []]
        if mc:
            lines = [('fb' + 'WXYZ'[i], 'WXYZ'[i] + ') ' + opts[i], w) for i, w in enumerate(q['wrong']) if w]
            if q.get('asks'):                                     # a question that asks for the odd one out
                lines.insert(0, ('fit', 'the answer, ' + plain(q['asks']), q['fits']))
        elif opts:
            ed['question'] += '\n' + '\n'.join(f'{i}) {o}' for i, o in enumerate(opts, 1))
            lines = [(f'fb{i}', f'{i}) {opts[i - 1]}', w) for i, w in enumerate(q['reasons'], 1)]
        else:
            for kind, head in (('no', ''), ('near', 'Close call: '), ('ask', 'Asked to say more: ')):
                lines += [(f'{kind}{i}', head + plain(l), w) for i, (l, w) in enumerate(q.get('wrong' if kind == 'no' else kind) or [], 1)]
        for k, _, w in lines:
            ed[k] = plain(w)
        if q.get('accepted'):
            ed['answer'] += ' (accept: ' + '; '.join(plain(a) for a in q['accepted']) + ')'
        yield make_item(id=q['id'], k='question', f='Multiple choice' if mc else 'Free response', c='sb', tp=[q['category']], n=q['topic'],
                        sub=f"{q['type'].capitalize()}, {q['format'].lower()} (" + (f"{q['year']}: set {q['set']}, round {q['round']}, number {q['number']}" if q.get('set') else 'written for the practice activity')
                            + ('; variation in the family: ' if q.get('variation') else '; family: ') * bool(q.get('family')) + q.get('family', '') + ')',
                        b=stem if mc else ed['question'], o=[dict(t='text', v=o) for o in opts] if mc else None, oa=q['key'] if mc else '',
                        a=ed['answer'], w=ed['explanation'], am=SB_BANK + 'images/' + q['figure'] + '.png' if q.get('figure') else '',
                        l=SB_SIM + '?q=' + q['id'], ed=ed, fb=[['clue', 'Clue after a miss']] + [[k, l] for k, l, _ in lines], st=q.get('steps') or [],
                        fl=[['why' if mc else 'explanation', 'Explanation'], ['clue', 'Clue']] + [[k, 'Feedback for ' + l] for k, l, _ in lines],
                        x=' '.join([q['id'], 'Science Bowl', q['type'], q['topic'], q.get('family', ''), 'variation' if q.get('variation') else '', stem, ed['answer']] + opts + [ed[k] for k, _, _ in lines] + [ed['clue'], ed['explanation']]))


LOADERS = [problems, quiz, bank, ap_bank, science_bowl, molecules, simulations]
WORD = 'organic-chemistry/word-docs/'


def docs():
    """downloads: one Word question document and one answer key per organic chapter, plus the molecule data and the Science Bowl teacher copies"""
    out = []
    folder = os.path.join(ROOT, WORD)
    names = sorted(os.listdir(folder)) if os.path.isdir(folder) else []
    for t in TAX:
        if t['id'] == 'X':
            continue
        pre = 'Ch%02d_' % int(t['id'])
        q = [n for n in names if n.startswith(pre) and n.endswith('_Questions.docx')]
        k = [n for n in names if n.startswith(pre) and n.endswith('_Answer_Key.docx')]
        if q and k:
            out.append(dict(n='Ch. %s %s' % (t['id'], t['short']), g=t['id'], q=WORD + q[0], k=WORD + k[0]))
    sb = SB_BANK + 'review-copy/'
    for n, p in [('Molecule data (CSV)', MOL + 'molecules.csv')] + [
            ('Science Bowl: ' + f[13:-20], sb + f) for f in (sorted(os.listdir(os.path.join(ROOT, sb))) if os.path.isdir(os.path.join(ROOT, sb)) else []) if f.endswith('.docx')]:
        if os.path.exists(os.path.join(ROOT, p)):
            out.append(dict(n=n, g='', q=urllib.parse.quote(p), k=''))
    return out


def main():
    data = [it for loader in LOADERS for it in loader()]
    tax = {'organic': [dict(id=t['id'], label=t['label'], short=t['short'], sections=t['sections']) for t in TAX]}
    for course in ('honors', 'ap', 'sb'):
        names = sorted({tp for d in data if d['c'] == course for tp in d['tp']})
        tax[course] = [dict(id=n, label=n, short=n, sections=[]) for n in names]
    docs_ = docs()
    missing = []
    for d in data:
        for key in ('im', 'am', 'l', 'z'):
            v = d.get(key)
            if v and not os.path.exists(os.path.join(ROOT, urllib.parse.unquote(v.split('?')[0]))):
                missing.append((d['id'], v))
        for o in d.get('o') or []:
            if o['t'] == 'img' and not os.path.exists(os.path.join(ROOT, o['v'])):
                missing.append((d['id'], o['v']))
    unplaced = [d['id'] for d in data if d['c'] == 'organic' and not d['s'] and d['k'] != 'sim']
    tpl = open(os.path.join(ROOT, 'tools', 'index_template.html'), encoding='utf-8').read()
    payload = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    ws_js = open(os.path.join(ROOT, 'tools', 'worksheet.js'), encoding='utf-8').read()
    ap = json.load(open(os.path.join(ROOT, 'ap-chemistry-prep', 'apprep-data.json'), encoding='utf-8'))
    for sim in ap['sims']:
        for rel in (urllib.parse.unquote(sim['link']), 'schoology-upload/' + sim['file']):
            base = 'ap-chemistry-prep/' if rel.startswith('schoology-upload') else ''
            if not os.path.exists(os.path.join(ROOT, base + rel)):
                missing.append(('ap-prep ' + sim['key'], rel))
    out = (tpl.replace('__APPREP__', payload(ap)).replace('__DATA__', payload(data)).replace('__TAX__', payload(tax)).replace('__DOCS__', payload(docs_))
              .replace('__SECLABEL__', payload(SEC_LABEL))
              .replace('/*__WS_CSS__*/', open(os.path.join(ROOT, 'tools', 'worksheet.css'), encoding='utf-8').read())
              .replace('/*__AP_CSS__*/', open(os.path.join(ROOT, 'tools', 'apprep.css'), encoding='utf-8').read())
              .replace('//__AP_JS__', open(os.path.join(ROOT, 'tools', 'apprep.js'), encoding='utf-8').read())
              .replace('//__WS_JS__', ws_js).replace('__COURSES__', payload(COURSE_LABEL)))
    assert '\u2014' not in out, 'em dash in generated page'
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(out)
    print(f'{len(data)} items, {len(out) // 1024} KB;', dict(Counter(d['k'] for d in data)), '| missing targets:', len(missing), missing[:3],
          '| organic items without a section:', len(unplaced), unplaced[:5])


if __name__ == '__main__':
    main()

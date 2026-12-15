"""The 45 items of the AP Chemistry midterm review (mixed multiple choice).

Every item is original, written for the skills and topic mix of the
teacher's midterm.
Every number below is computed here, never typed twice; tools/validate.js
computes the keys again on its own.

Markup in text: _2 or _{rxn} subscript, ^{2+} superscript (a hyphen inside a
superscript prints as a minus sign). All math is LaTeX between $ ... $ (inline)
or $$ ... $$ (a line of its own), typeset by build/tex.js; units that cancel
are struck through with \\cancel. Choice tuple: C(text, ok, feedback, img=None).
Wrong-choice feedback names the error and the next move without giving the
answer away.

The teacher's methods (Dec 2026): equilibrium problems with starting amounts
are worked with an ICE table (ice()); gas-law problems with a Modeling
Chemistry PVnT table (pvnt()) and proportional reasoning, each factor chosen by
what the change does to the collisions of the particles with the walls.
"""
from math import sqrt, log10

STRANDS = {
    "EQ": "Equilibrium",
    "AB": "Acids, bases, buffers and titrations",
    "KI": "Kinetics",
    "GA": "Gases and kinetic molecular theory",
    "TH": "Thermochemistry and thermodynamics",
    "ST": "Stoichiometry, solutions and reactions",
}


def C(t, ok=False, fb="", img=None, alt=None):
    return dict(t=t, ok=ok, fb=fb, img=img, alt=alt)


def fmt(x, sig=2):
    """x to sig significant figures, plain decimal."""
    if x == 0:
        return "0"
    from math import floor
    from decimal import Decimal, ROUND_HALF_UP
    d = sig - 1 - int(floor(log10(abs(x))))
    q = Decimal(1).scaleb(-d)
    return str(Decimal(repr(x)).quantize(q, rounding=ROUND_HALF_UP))


def L(s, **v):
    """Fill <<name>> slots in a LaTeX string (no f-strings: LaTeX is full of braces)."""
    for k, x in v.items():
        s = s.replace("<<" + k + ">>", str(x))
    assert "<<" not in s, s
    return s


def ice(eq, nu, init, d, caption, num=None):
    """An ICE table. eq: the equation as cells (species, "⇌", "+"); nu: the coefficients (negative for reactants);
    init: the starting values as written; d: +1 if the reaction goes forward, -1 if in reverse;
    num: an optional (label, values) row of equilibrium numbers. The C and E rows are computed."""
    Cr, Er = [], []
    for n, i0 in zip(nu, init):
        c = d * n
        term = ("" if abs(c) == 1 else str(abs(c))) + "x"
        Cr.append("$" + ("+" if c > 0 else "-") + term + "$")
        if float(i0) == 0:
            Er.append("$" + ("" if c > 0 else "-") + term + "$")
        else:
            Er.append("$" + i0 + (" + " if c > 0 else " - ") + term + "$")
    rows = [("I", ["$" + i + "$" for i in init]), ("C", Cr), ("E", Er)]
    if num:
        rows.append(num)
    return {"ice": dict(eq=eq, caption=caption, rows=rows)}


def pvnt(initial, final, change, caption="PVnT table"):
    """A Modeling Chemistry PVnT table: columns P, V, n, T; rows for the two states and the change."""
    return {"pvnt": dict(caption=caption, rows=[("Initial (1)", initial), ("Final (2)", final), ("Change", change)])}


ITEMS = []


def item(**kw):
    kw.setdefault("img", None)
    kw.setdefault("alt", None)
    kw.setdefault("table", None)
    kw.setdefault("eimg", None)
    kw.setdefault("ealt", None)
    kw.setdefault("fixed", False)
    kw.setdefault("grid", False)
    kw.setdefault("steps", None)
    ITEMS.append(kw)


RXN = r"\text{ kJ/mol}_{\text{rxn}}"        # AP units: kJ/mol_rxn
KJ_PER = r"\,\frac{\text{kJ}}{\text{mol}_{\text{rxn}}}"

# ---------------------------------------------------------------- equilibrium

# e01: Q against K_P from a table of starting pressures
E01 = dict(K=0.40, NOCl=0.40, NO=0.20, Cl2=1.0)
E01["Q"] = E01["NO"] ** 2 * E01["Cl2"] / E01["NOCl"] ** 2
E01["Qinv"] = 1 / E01["Q"]
E01["Qnoexp"] = E01["NO"] * E01["Cl2"] / E01["NOCl"]
assert E01["Q"] < E01["K"] < E01["Qnoexp"] < E01["Qinv"]
item(id="e01", s="EQ",
     stem="2 NOCl(g) ⇌ 2 NO(g) + Cl_2(g) &nbsp;&nbsp; $K_P = 0.40$<br>"
          "A rigid flask held at constant temperature is filled with the three gases at the partial pressures in the table. "
          "Which statement describes what happens as the mixture approaches equilibrium?",
     table=[["Gas", "Starting partial pressure (atm)"], ["NOCl", "0.40"], ["NO", "0.20"], ["Cl_2", "1.0"]],
     img="e01", alt="A rigid flask holding 4 NOCl molecules, 2 NO molecules and 10 Cl2 molecules, in proportion to the partial pressures.",
     choices=[
         C("More NO and Cl_2 form, because $Q_P < K_P$.", True),
         C("More NOCl forms, because $Q_P > K_P$.", False,
           "Recalculate $Q_P$. It is products over reactants, with each partial pressure raised to the power of its coefficient "
           "in the balanced equation: two of the pressures are squared."),
         C("Nothing changes, because the mixture is already at equilibrium.", False,
           "The mixture is at equilibrium only if $Q_P = K_P$. Calculate $Q_P$ from the starting pressures and compare it with 0.40."),
         C("It cannot be determined unless the volume of the flask is known.", False,
           "Partial pressures are all you need to calculate $Q_P$ and compare it with $K_P$; the volume is already built into each pressure."),
     ],
     explain=[
         L(r"$$Q_P = \frac{(P_{\mathrm{NO}})^{2}(P_{\mathrm{Cl}_2})}{(P_{\mathrm{NOCl}})^{2}} = \frac{(0.20)^{2}(1.0)}{(0.40)^{2}}"
           r" = \frac{0.040}{0.16} = <<Q>>$$", Q=fmt(E01["Q"])),
         L(r"$Q_P = <<Q>> < K_P = 0.40$, so the forward reaction runs faster than the reverse until $Q_P$ rises to $K_P$. "
           r"In the ICE table the change row is − for NOCl and + for NO and Cl_2, in the ratio of the coefficients: more NO and "
           r"Cl_2 form.", Q=fmt(E01["Q"])),
         ice(["2 NOCl(g)", "⇌", "2 NO(g)", "+", "Cl_2(g)"], [-2, 2, 1], ["0.40", "0.20", "1.0"], +1,
             "ICE table, partial pressures in atm"),
     ])

# e02: Le Chatelier, equal moles of gas on both sides
item(id="e02", s="EQ",
     stem=r"N_2(g) + O_2(g) ⇌ 2 NO(g) &nbsp;&nbsp; $\Delta H^{\circ} = +181" + RXN + "$<br>"
          "The system above is at equilibrium in a cylinder fitted with a movable piston. "
          "Which of the following changes will increase the amount of NO(g) present when equilibrium is re-established?",
     img="e02", alt="A cylinder with a piston holding a mixture of N2, O2 and NO molecules.",
     choices=[
         C("Adding more O_2(g)", True),
         C("Pushing the piston in to decrease the volume", False,
           "Count the moles of gas on each side: 2 on the left and 2 on the right. A change in volume shifts an equilibrium only "
           "when the two sides have different numbers of moles of gas."),
         C("Adding a catalyst", False,
           "A catalyst speeds up the forward and reverse reactions equally. Equilibrium is reached sooner, but the amount of NO "
           "at equilibrium is the same."),
         C("Lowering the temperature", False,
           r"Look at the sign of $\Delta H^{\circ}$. In an endothermic reaction heat acts like a reactant. What does taking heat "
           r"away do to the position of equilibrium?"),
     ],
     explain="Adding O_2, a reactant, makes $Q < K$, so the reaction shifts forward and uses up some of the added O_2, "
             "making more NO. A volume change does nothing here (2 mol of gas on each side), a catalyst changes only how fast "
             "equilibrium is reached, and cooling an endothermic reaction shifts it back toward N_2 and O_2.")

# e04 uses this equilibrium (its graph)
E03 = dict(PCl5=(1.00, 0.70), PCl3=(0.0, 0.30), Cl2=(0.20, 0.50))

# e15: pure N2O4 breaking apart in a rigid container, drawn as molecules at four times. The counts come from a rate
# model in molecules (forward rate kf*N, reverse rate kr*D^2, D = 2(N0 - N)), so the particle diagrams and the rate
# graph in the explanation are the same run.
E15 = dict(N0=9, Neq=4, kf=1.0)
E15["Deq"] = 2 * (E15["N0"] - E15["Neq"])
E15["kr"] = E15["kf"] * E15["Neq"] / E15["Deq"] ** 2      # forward rate = reverse rate at equilibrium


def e15_run(dt=1e-4, tmax=6.0):
    """(t, N) samples of the model; N is the number of N2O4 molecules."""
    t, n, out = 0.0, float(E15["N0"]), [(0.0, float(E15["N0"]))]
    while t < tmax:
        d = 2 * (E15["N0"] - n)
        n += (-E15["kf"] * n + E15["kr"] * d * d) * dt
        t += dt
        out.append((t, n))
    return out


def _e15_times():
    run = e15_run()
    t1 = next(t for t, n in run if n <= 6.0)                    # equal numbers of N2O4 and NO2: on the way, not equilibrium
    t2 = next(t for t, n in run if n <= E15["Neq"] * 1.01)      # within 1% of equilibrium: the drawing shows 4 and 10
    return [0.0, t1, t2, 2 * t2]


E15["t"] = _e15_times()
E15["N"] = [round(n) for n in (min(e15_run(), key=lambda r: abs(r[0] - t))[1] for t in E15["t"])]
E15["D"] = [2 * (E15["N0"] - n) for n in E15["N"]]
assert E15["N"] == [9, 6, 4, 4] and E15["D"] == [0, 6, 10, 10]
assert E15["N"][1] == E15["D"][1]                                # the trap: equal numbers at t1
assert (E15["N"][2], E15["D"][2]) == (E15["N"][3], E15["D"][3]) != (E15["N"][1], E15["D"][1])
item(id="e15", s="EQ",
     stem=r"N_2O_4(g) ⇌ 2 NO_2(g)<br>"
          r"A sample of N_2O_4(g) is placed in a previously evacuated rigid container at constant temperature. The particle "
          r"diagrams show the contents of the container at four times. At which of the times shown had the system first "
          r"reached equilibrium, and why?",
     img="e15", alt="Four particle diagrams of the same container in time order. t0: 9 N2O4 molecules. t1: 6 N2O4 and 6 NO2. "
                    "t2: 4 N2O4 and 10 NO2. t3: 4 N2O4 and 10 NO2.",
     eimg="e15x", ealt="Rate against time. The forward rate (N2O4 breaking apart) starts high and falls; the reverse rate "
                       "(NO2 joining to form N2O4) starts at zero and rises. At t1 the forward rate is still much greater; by t2 "
                       "the two rates are equal, and they stay equal through t3.",
     choices=[
         C(r"At $t_2$, because the numbers of N_2O_4 and NO_2 molecules do not change from $t_2$ to $t_3$.", True),
         C(r"At $t_1$, because at $t_1$ the container holds equal numbers of N_2O_4 and NO_2 molecules.", False,
           r"Equal numbers do not mean equilibrium. Compare $t_1$ with $t_2$: did the numbers keep changing after $t_1$?"),
         C(r"At $t_3$, because the molecules have to stop reacting before a system can be at equilibrium.", False,
           r"At equilibrium the reactions keep going, at equal rates, so the numbers stop changing. When did they stop changing?"),
         C(r"Not by $t_3$, because a system is not at equilibrium while N_2O_4 molecules are still left over.", False,
           r"At equilibrium the reactants and the products are both present. Do the numbers change between $t_2$ and $t_3$?"),
     ],
     explain=[
         L(r"Count the molecules in each diagram. $t_0$: <<n0>> N_2O_4. $t_1$: <<n1>> N_2O_4 and <<d1>> NO_2. $t_2$ and "
           r"$t_3$: <<n2>> N_2O_4 and <<d2>> NO_2. Each N_2O_4 that breaks apart makes 2 NO_2: by $t_2$, <<k>> have broken apart, "
           r"and $2 \times <<k>> = <<d2>>$ NO_2.",
           n0=E15["N"][0], n1=E15["N"][1], d1=E15["D"][1], n2=E15["N"][2], d2=E15["D"][2], k=E15["N0"] - E15["N"][2]),
         r"Between $t_1$ and $t_2$ the numbers are still changing: N_2O_4 breaks apart faster than it forms (the forward rate is "
         r"greater than the reverse rate). The equal numbers at $t_1$ are only a moment on the way.",
         r"From $t_2$ to $t_3$ nothing changes, so the system had reached equilibrium by $t_2$. The reactions have not stopped: "
         r"N_2O_4 keeps breaking apart and forming at equal rates, as the graph shows.",
     ])

item(id="e04", s="EQ",
     stem="PCl_5(g) ⇌ PCl_3(g) + Cl_2(g)<br>"
          "PCl_5 and some Cl_2 are placed in a rigid container, and the mixture reaches equilibrium. At time $t_2$ more Cl_2(g) is injected while the temperature "
          "is held constant (the jump in the Cl_2 line). Which of the following will most likely occur as the system returns to equilibrium?",
     img="e04", alt="Concentration against time for PCl5, PCl3 and Cl2 at equilibrium, with the Cl2 line jumping up at time t2. "
                    "Nothing is drawn after t2.",
     choices=[
         C("The concentration of PCl_5 will increase.", True),
         C("The value of the equilibrium constant will increase.", False,
           "Adding a substance changes $Q$, not $K$. $K$ changes only when the temperature changes, and here it is held constant."),
         C("The concentration of PCl_3 will increase.", False,
           "Adding Cl_2, a product, makes $Q > K$. Which direction lowers $Q$, and what does that direction do to PCl_3?"),
         C("The concentration of Cl_2 will fall below its value before $t_2$.", False,
           "The shift uses up only part of the added Cl_2. The system partly offsets a change; it never undoes all of it, "
           "so Cl_2 ends higher than before the addition."),
     ],
     explain=[
         r"Right after $t_2$, $$Q = \frac{[\mathrm{PCl}_3][\mathrm{Cl}_2]}{[\mathrm{PCl}_5]}$$ is larger than $K$ (the top grew), "
         "so the reverse reaction runs faster until $Q$ falls back to $K$. The reverse reaction uses PCl_3 and Cl_2 and makes "
         "PCl_5, so [PCl_5] rises, [PCl_3] falls and [Cl_2] falls part of the way back. $K$ is unchanged because the temperature "
         "is unchanged.",
     ])

# e05: K_P for evaporation read from a pressure-time graph (liquid always present)
E05 = dict(P=0.078)
item(id="e05", s="EQ",
     stem="A few mL of ethanol, C_2H_5OH(l), are put into a previously evacuated rigid 1.0 L flask attached to a pressure gauge "
          "and held at 298 K. Liquid remains at the bottom of the flask at all times. The graph shows the pressure in the flask. "
          "The value of $K_P$ for C_2H_5OH(l) ⇌ C_2H_5OH(g) at 298 K is closest to",
     img="e05", alt="Pressure against time. The pressure rises from 0 and levels off at about 0.078 atm after about 30 seconds.",
     choices=[
         C("0.006", False,
           "The coefficient of C_2H_5OH(g) is 1, so its pressure is not squared in $K_P$."),
         C("0.04", False,
           "You read the pressure before the curve levelled off. Equilibrium is where the pressure stops changing."),
         C("0.08", True),
         C("13", False,
           "The liquid is left out of $K_P$ (pure liquids and solids never appear in $K$). The gas is the product, so its "
           "pressure goes on top, not underneath."),
     ],
     explain=[
         r"$$K_P = P_{\mathrm{C}_2\mathrm{H}_5\mathrm{OH}(g)}$$",
         L(r"The liquid is left out of the expression. The pressure stops changing at about <<P>> atm (liquid and vapour are at "
           r"equilibrium), so $K_P \approx 0.08$.", P=E05["P"]),
     ])

# e06: K_P by ICE from a total-pressure change
E06 = dict(P0=3.0, Ptot=3.5)
x = E06["Ptot"] - E06["P0"]                      # total = P0 + x for 2 SO3 -> 2 SO2 + O2
E06.update(x=x, SO3=E06["P0"] - 2 * x, SO2=2 * x, O2=x)
E06["K"] = E06["SO2"] ** 2 * E06["O2"] / E06["SO3"] ** 2
E06["K_noexp"] = E06["SO2"] * E06["O2"] / E06["SO3"]
xs = E06["Ptot"] - E06["P0"]                     # all changes taken as x (coefficients ignored)
E06["K_nocoef"] = xs ** 2 * xs / (E06["P0"] - xs) ** 2
E06["K_init"] = E06["SO2"] ** 2 * E06["O2"] / E06["P0"] ** 2
assert abs(E06["K"] - 0.125) < 1e-12
item(id="e06", s="EQ",
     stem="2 SO_3(g) ⇌ 2 SO_2(g) + O_2(g)<br>"
          "Pure SO_3(g) is injected into a rigid, previously evacuated flask at 1000 K. The pressure in the flask is "
          "initially %.1f atm. After the reaction reaches equilibrium at 1000 K, the total pressure is %.1f atm. "
          "What is the value of $K_P$ at 1000 K?" % (E06["P0"], E06["Ptot"]),
     img="e06", alt="Two drawings of the same flask and pressure gauge: at the start it holds only SO3 at 3.0 atm; at equilibrium the gauge reads 3.5 atm in total.",
     choices=[
         C(fmt(E06["K_nocoef"]), False,
           "Check the C row of your ICE table: the changes must follow the coefficients. For every 2 SO_3 that react, 2 SO_2 and "
           "1 O_2 form, so the changes are $-2x$, $+2x$ and $+x$, and the total rises by $x$."),
         C(fmt(E06["K_init"]), False,
           "The SO_3 pressure at equilibrium is not its starting pressure: some SO_3 reacted. Use the E row of your ICE table, "
           "$3.0 - 2x$."),
         C(fmt(E06["K"]), True),
         C(fmt(E06["K_noexp"]), False,
           "Your pressures are right. In $K_P$ each pressure is raised to the power of its coefficient: SO_2 and SO_3 are squared."),
     ],
     explain=[
         "Set up an ICE table in atm. Only SO_3 is there at the start. For every 2 SO_3 that react, 2 SO_2 and 1 O_2 form, so "
         "let the O_2 formed be $x$:",
         ice(["2 SO_3(g)", "⇌", "2 SO_2(g)", "+", "O_2(g)"], [-2, 2, 1], ["3.0", "0", "0"], +1,
             "ICE table, partial pressures in atm",
             num=(L(r"E, $x = <<x>>$", x=fmt(x)), ["$%s$" % fmt(E06["SO3"]), "$%s$" % fmt(E06["SO2"]), "$%s$" % fmt(E06["O2"])])),
         L(r"The total pressure at equilibrium is the sum of the E row: "
           r"$$P_{\text{total}} = (3.0 - 2x) + 2x + x = 3.0 + x = 3.5\text{ atm}$$ so $x = <<x>>\text{ atm}$.", x=fmt(x)),
         L(r"$$K_P = \frac{(P_{\mathrm{SO}_2})^{2}(P_{\mathrm{O}_2})}{(P_{\mathrm{SO}_3})^{2}} = \frac{(<<so2>>)^{2}(<<o2>>)}{(<<so3>>)^{2}}"
           r" = 0.125 \approx 0.13$$", so2=fmt(E06["SO2"]), o2=fmt(E06["O2"]), so3=fmt(E06["SO3"])),
     ])

# e07: solve K_P for an unknown pressure
E07 = dict(K=49, PH2=0.20, PI2=0.20)
E07["PHI"] = sqrt(E07["K"] * E07["PH2"] * E07["PI2"])
E07["sq"] = E07["K"] * E07["PH2"] * E07["PI2"]
E07["one"] = E07["K"] * E07["PH2"]
E07["div"] = sqrt(E07["PH2"] * E07["PI2"] / E07["K"])
assert abs(E07["PHI"] - 1.4) < 1e-9
item(id="e07", s="EQ",
     stem="H_2(g) + I_2(g) ⇌ 2 HI(g) &nbsp;&nbsp; $K_P = 49$ at a certain temperature<br>"
          r"In an equilibrium mixture at this temperature, $P_{\mathrm{H}_2} = 0.20\text{ atm}$ and "
          r"$P_{\mathrm{I}_2} = 0.20\text{ atm}$. What is $P_{\mathrm{HI}}$?",
     img="e07", alt="A rigid container labelled with the equilibrium partial pressures: H2 0.20 atm, I2 0.20 atm, HI unknown.",
     choices=[
         C("%s atm" % fmt(E07["div"]), False,
           r"$K_P$ has the product on top: $K_P = \frac{(P_{\mathrm{HI}})^{2}}{(P_{\mathrm{H}_2})(P_{\mathrm{I}_2})}$. To solve for "
           r"$P_{\mathrm{HI}}$, multiply $K_P$ by the two pressures; do not divide."),
         C("%s atm" % fmt(E07["PHI"]), True),
         C("%s atm" % fmt(E07["sq"]), False,
           r"That number is $(P_{\mathrm{HI}})^{2}$, not $P_{\mathrm{HI}}$. The coefficient 2 means $P_{\mathrm{HI}}$ is squared "
           r"in $K_P$, so one more step is needed."),
         C("%s atm" % fmt(E07["one"]), False,
           "Both H_2 and I_2 are in the denominator of $K_P$. Multiply $K_P$ by both of their pressures."),
     ],
     explain=[
         r"The mixture is already at equilibrium, so the pressures go straight into $K_P$:"
         r"$$K_P = \frac{(P_{\mathrm{HI}})^{2}}{(P_{\mathrm{H}_2})(P_{\mathrm{I}_2})}$$",
         L(r"$$(P_{\mathrm{HI}})^{2} = K_P(P_{\mathrm{H}_2})(P_{\mathrm{I}_2}) = (49)(0.20)(0.20) = <<sq>>$$"
           r"$$P_{\mathrm{HI}} = \sqrt{<<sq>>} = <<p>>\text{ atm}$$", sq=fmt(E07["sq"], 3), p=fmt(E07["PHI"])),
     ])

# e08: colour change with temperature (cobalt chloride)
item(id="e08", s="EQ",
     stem="Co(H_2O)_6^{2+}(aq) + 4 Cl^{-}(aq) ⇌ CoCl_4^{2-}(aq) + 6 H_2O(l)<br>"
          "Co(H_2O)_6^{2+} is pink and CoCl_4^{2-} is blue. A purple equilibrium mixture turns blue in a hot-water bath and "
          "pink in an ice bath. Which statement best explains these observations?",
     img="e08", alt="Two test tubes of the same mixture: the one in a beaker of hot water is blue, the one in a beaker of ice is pink.",
     choices=[
         C("The forward reaction is endothermic.", True),
         C("The forward reaction is exothermic.", False,
           "Heating shifts an equilibrium toward the side that absorbs heat. Which colour, and so which side, wins in the hot water?"),
         C("The hot water adds more Cl^{-} ions to the mixture.", False,
           "The test tube is closed off from the bath: no Cl^{-} is added. A temperature change works by changing the value of $K$."),
         C("The ice bath lowers the activation energy of the reverse reaction.", False,
           "Temperature does not change activation energy (a catalyst does). Think about which direction absorbs heat."),
     ],
     explain="Heating shifts the equilibrium toward blue CoCl_4^{2-} (the products), and cooling shifts it toward pink "
             "Co(H_2O)_6^{2+}. A reaction that heat pushes forward absorbs heat going forward: the forward reaction is "
             "endothermic, and $K$ increases with temperature.")

# e09: inert gas at constant volume (a PVnT table for one reacting gas)
item(id="e09", s="EQ",
     stem="2 SO_2(g) + O_2(g) ⇌ 2 SO_3(g)<br>"
          "The mixture above is at equilibrium in a rigid container. A sample of He(g) is added while the volume and the "
          "temperature are held constant. Which of the following best predicts the effect on the partial pressures of SO_2, O_2 and SO_3?",
     img="e09", alt="Two drawings of the same rigid container: the equilibrium mixture of SO2, O2 and SO3, then the same mixture with He atoms added.",
     choices=[
         C("None of the three partial pressures changes.", True),
         C("$P_{\\mathrm{SO}_3}$ increases, because the total pressure is higher.", False,
           "Adding He raises the total pressure, but at constant volume the reacting gases keep their partial pressures, "
           "so $Q$ still equals $K$ and nothing shifts."),
         C("$P_{\\mathrm{SO}_3}$ decreases, because the He takes up room in the container.", False,
           "Gas particles take up almost none of a container's volume. Each reacting gas still has the same moles in the same volume."),
         C("All three partial pressures increase along with the total pressure.", False,
           "The total rises only by the partial pressure of the He. Make a PVnT table for one reacting gas: which of its $n$, "
           "$V$ and $T$ changed?"),
     ],
     explain=[
         "Make a PVnT table for one of the reacting gases, SO_3 (SO_2 and O_2 work the same way):",
         pvnt(["$P_{\\mathrm{SO}_3}$", "$V$", "$n_{\\mathrm{SO}_3}$", "$T$"],
              ["?", "$V$", "$n_{\\mathrm{SO}_3}$", "$T$"],
              ["?", "none (rigid)", "none", "none"]),
         "Nothing that sets the SO_3 pressure has changed. The same SO_3 molecules, moving at the same speeds, hit the same walls "
         "just as often and just as hard, so $P_{\\mathrm{SO}_3}$ is unchanged. The He atoms add collisions of their own, which "
         "raise only the total pressure. $Q$ still equals $K$, and the equilibrium does not shift.",
     ])

# e10: Q > K, direction and reason paired
E10 = dict(K=0.50, N2=1.0, H2=0.50, NH3=2.0)
E10["Q"] = E10["NH3"] ** 2 / (E10["N2"] * E10["H2"] ** 3)
assert E10["Q"] > E10["K"] and 1 / E10["Q"] < E10["K"]
item(id="e10", s="EQ",
     stem="N_2(g) + 3 H_2(g) ⇌ 2 NH_3(g) &nbsp;&nbsp; $K_c = 0.50$ at a certain temperature<br>"
          r"A rigid container at this temperature initially holds $[\mathrm{N}_2] = 1.0\text{ M}$, $[\mathrm{H}_2] = 0.50\text{ M}$ and "
          r"$[\mathrm{NH}_3] = 2.0\text{ M}$. "
          "Which of the following best predicts what happens as the system approaches equilibrium?",
     img="e10", alt="A bar graph of the starting concentrations: N2 1.0 M, H2 0.50 M, NH3 2.0 M.",
     choices=[
         C("The amount of NH_3 will increase, because $Q < K_c$.", False,
           r"Recalculate $Q$: $[\mathrm{NH}_3]^{2}$ goes on top and $[\mathrm{N}_2][\mathrm{H}_2]^{3}$ on the bottom, products over reactants."),
         C("The amount of NH_3 will decrease, because $Q < K_c$.", False,
           "If $Q$ were less than $K$, the reaction would go forward to raise $Q$, making more NH_3. Calculate $Q$ and compare again."),
         C("The amount of NH_3 will increase, because $Q > K_c$.", False,
           "When $Q > K$ there is too much product for equilibrium. Which direction lowers $Q$?"),
         C("The amount of NH_3 will decrease, because $Q > K_c$.", True),
     ],
     fixed=True,
     explain=[
         L(r"$$Q = \frac{[\mathrm{NH}_3]^{2}}{[\mathrm{N}_2][\mathrm{H}_2]^{3}} = \frac{(2.0)^{2}}{(1.0)(0.50)^{3}} = \frac{4.0}{0.125}"
           r" = <<Q>>$$", Q=fmt(E10["Q"])),
         L(r"$Q = <<Q>> > K_c = 0.50$, so the reverse reaction runs faster until $Q$ falls to $K_c$. In the ICE table the change "
           r"row runs backward: NH_3 is used up while N_2 and H_2 form.", Q=fmt(E10["Q"])),
         ice(["N_2(g)", "+", "3 H_2(g)", "⇌", "2 NH_3(g)"], [-1, -3, 2], ["1.0", "0.50", "2.0"], -1,
             "ICE table, concentrations in M"),
     ])

# e11: K for a target reaction from two given reactions (one reversed)
item(id="e11", s="EQ",
     stem="Based on the information in the table, which expression gives the equilibrium constant, $K$, for the reaction below?"
          "<br>AgCl(s) + 2 NH_3(aq) ⇌ Ag(NH_3)_2^{+}(aq) + Cl^{-}(aq)",
     table=[["Reaction", "$K$"],
            ["Ag(NH_3)_2^{+}(aq) ⇌ Ag^{+}(aq) + 2 NH_3(aq)", "$K_1$"],
            ["AgCl(s) ⇌ Ag^{+}(aq) + Cl^{-}(aq)", r"$K_{\mathrm{sp}}$"]],
     eimg="e11x", ealt="The two reactions stacked: the Ksp reaction as written, and the first reaction reversed so that its K "
                       "becomes 1/K1. Ag+ cancels, and the sum is the target reaction with K = Ksp × 1/K1.",
     choices=[
         C(r"$K = (K_{\mathrm{sp}})(K_1)$", False,
           "Adding the two reactions as written does not give the target: Ag(NH_3)_2^{+} must be a product. "
           "Reversing a reaction inverts its $K$."),
         C(r"$K = \frac{K_{\mathrm{sp}}}{K_1}$", True),
         C(r"$K = \frac{K_1}{K_{\mathrm{sp}}}$", False,
           r"Which reaction must be reversed? The target has AgCl(s) as a reactant, just as the $K_{\mathrm{sp}}$ reaction does, "
           "so that one stays as written."),
         C(r"$K = \frac{1}{(K_{\mathrm{sp}})(K_1)}$", False,
           "Only one of the two reactions needs reversing. Check which side Ag(NH_3)_2^{+} and AgCl(s) are on in the target."),
     ],
     explain=[
         r"Keep the $K_{\mathrm{sp}}$ reaction as written (AgCl(s) is a reactant in the target). Reverse the first reaction so "
         r"Ag(NH_3)_2^{+} is a product: its constant becomes $\frac{1}{K_1}$. Adding the two reactions cancels Ag^{+} and gives "
         r"the target, and adding reactions multiplies their constants:",
         r"$$K = K_{\mathrm{sp}} \times \frac{1}{K_1} = \frac{K_{\mathrm{sp}}}{K_1}$$",
     ])

# e12: very large K, equal starting moles
E12 = dict(K=4.6e9, n=1.0, V=10.0)
E12["c0"] = E12["n"] / E12["V"]
E12["left"] = sqrt(E12["c0"] / E12["K"])          # [CO] = [Cl2] = y with 0.10 / y^2 = K
item(id="e12", s="EQ",
     stem=r"CO(g) + Cl_2(g) ⇌ COCl_2(g) &nbsp;&nbsp; $K_c = 4.6 \times 10^{9}$ at 373 K<br>"
          "A 1.0 mol sample of CO(g) and a 1.0 mol sample of Cl_2(g) are put into a previously evacuated, rigid 10.0 L "
          "container at 373 K. Which of the following is true when the system reaches equilibrium?",
     img="e12", alt="The container at the start, holding equal numbers of CO and Cl2 molecules and no COCl2.",
     choices=[
         C(r"$[\mathrm{COCl}_2] > [\mathrm{Cl}_2]$", True),
         C(r"$[\mathrm{CO}] > [\mathrm{Cl}_2]$", False,
           "CO and Cl_2 start with the same amount and react 1 to 1, so whatever happens they stay equal to each other."),
         C(r"$[\mathrm{CO}] > [\mathrm{COCl}_2]$", False,
           r"$K_c$ is very large, $4.6 \times 10^{9}$. What does a large $K$ tell you about products compared with reactants at equilibrium?"),
         C(r"$[\mathrm{CO}] = [\mathrm{Cl}_2] = [\mathrm{COCl}_2]$", False,
           "Equilibrium does not mean equal concentrations. Use the size of $K$ to decide which side is favoured."),
     ],
     explain=[
         L(r"Starting concentrations: $$[\mathrm{CO}] = [\mathrm{Cl}_2] = \frac{1.0\text{ mol}}{10.0\text{ L}} = <<c>>\text{ M}$$",
           c=fmt(E12["c0"])),
         ice(["CO(g)", "+", "Cl_2(g)", "⇌", "COCl_2(g)"], [-1, -1, 1], ["0.10", "0.10", "0"], +1,
             "ICE table, concentrations in M",
             num=(r"E, $x \approx 0.10$", [r"$\approx 0$", r"$\approx 0$", r"$0.10$"])),
         L(r"$K_c = 4.6 \times 10^{9}$ is huge, so the reaction goes almost to completion: $x$ is very nearly 0.10. "
           r"The CO and Cl_2 left are tiny and equal, $$[\mathrm{CO}] = [\mathrm{Cl}_2] = \sqrt{\frac{0.10}{4.6 \times 10^{9}}}"
           r" \approx 5 \times 10^{-6}\text{ M}$$ so $[\mathrm{COCl}_2] \approx 0.10\text{ M}$ is far greater than $[\mathrm{Cl}_2]$.",
           ),
     ])
assert 4e-6 < E12["left"] < 5.5e-6

# e13: small K, equal starting amounts of all species
E13 = dict(K=2.0e-3, n=0.10)
E13["Q"] = E13["n"] ** 2 * E13["n"] / E13["n"] ** 2
assert E13["Q"] > E13["K"]
item(id="e13", s="EQ",
     stem=r"2 NOBr(g) ⇌ 2 NO(g) + Br_2(g) &nbsp;&nbsp; $K_c = 2.0 \times 10^{-3}$ at a certain temperature<br>"
          "A 0.10 mol sample of each of the three species is injected into a rigid, previously evacuated 1.0 L container at "
          "this temperature. Which species will have the highest concentration when the system reaches equilibrium?",
     img="e13", alt="The container at the start, holding equal numbers of NOBr, NO and Br2 molecules.",
     choices=[
         C("NOBr(g)", True),
         C("NO(g)", False,
           "Compare $Q$ with $K$ first. With $Q > K$, which way does the reaction go, and is NO made or used up?"),
         C("Br_2(g)", False,
           "Br_2 is a product. Compare $Q$ with $K$ to find the direction: is Br_2 being formed or used up?"),
         C("All three stay equal.", False,
           r"The mixture is at equilibrium only if $Q = K$. Here $Q = 0.10$, which is not $2.0 \times 10^{-3}$, so the "
           r"concentrations must change."),
     ],
     explain=[
         L(r"$$Q = \frac{[\mathrm{NO}]^{2}[\mathrm{Br}_2]}{[\mathrm{NOBr}]^{2}} = \frac{(0.10)^{2}(0.10)}{(0.10)^{2}} = <<Q>>$$",
           Q=fmt(E13["Q"])),
         L(r"$Q = <<Q>> > K_c = 2.0 \times 10^{-3}$, so the reaction runs in reverse: in the ICE table NO and Br_2 are used up "
           r"and NOBr forms.", Q=fmt(E13["Q"])),
         ice(["2 NOBr(g)", "⇌", "2 NO(g)", "+", "Br_2(g)"], [-2, 2, 1], ["0.10", "0.10", "0.10"], -1,
             "ICE table, concentrations in M"),
         "NOBr gains $2x$ while the others lose, so NOBr ends with the highest concentration.",
     ])

# ---------------------------------------------------------------- acids and bases

A01 = dict(Ka1=5.9e-2, Ka2=6.4e-5, c=0.50)
A01["H"] = A01["Ka2"]                                     # equal HA- and A2-: [H+] about Ka2
A01["H2A"] = A01["H"] * A01["c"] / A01["Ka1"]
assert 4.5e-4 < A01["H2A"] < 6e-4
item(id="a01", s="AB",
     stem="Equal volumes of 1 M NaHC_2O_4 and 1 M Na_2C_2O_4 (50 mL each) are mixed. Use the acid-dissociation constants "
          "of oxalic acid in the table. Which species has the smallest concentration in the mixed solution?",
     table=[["Reaction", "$K_a$"],
            ["H_2C_2O_4 ⇌ H^{+} + HC_2O_4^{-}", r"$K_{a1} = 5.9 \times 10^{-2}$"],
            ["HC_2O_4^{-} ⇌ H^{+} + C_2O_4^{2-}", r"$K_{a2} = 6.4 \times 10^{-5}$"]],
     img="a01", alt="A beaker of NaHC2O4 solution and a beaker of Na2C2O4 solution poured together into one beaker.",
     choices=[
         C("Na^{+}", False,
           "Both salts release Na^{+}, and Na^{+} does not react with anything here. It is the most concentrated ion in the solution."),
         C("HC_2O_4^{-}", False,
           "HC_2O_4^{-} was added directly from NaHC_2O_4 (0.50 M after mixing), and $K_{a2}$ is small, so most of it stays."),
         C("C_2O_4^{2-}", False,
           "C_2O_4^{2-} was added directly from Na_2C_2O_4 (0.50 M after mixing), so it is present in a large amount."),
         C("H_2C_2O_4", True),
     ],
     explain=[
         r"No H_2C_2O_4 was added; it forms only when HC_2O_4^{-} takes an H^{+}. The mixture is a buffer of HC_2O_4^{-} and "
         r"C_2O_4^{2-} (0.50 M each), so $[\mathrm{H}^{+}] \approx K_{a2} = 6.4 \times 10^{-5}\text{ M}$ (pH about 4.2). "
         r"Rearranging $K_{a1}$:",
         r"$$[\mathrm{H}_2\mathrm{C}_2\mathrm{O}_4] = \frac{[\mathrm{H}^{+}][\mathrm{HC}_2\mathrm{O}_4^{-}]}{K_{a1}}"
         r" = \frac{(6.4 \times 10^{-5})(0.50)}{5.9 \times 10^{-2}}$$"
         r"$$\approx 5 \times 10^{-4}\text{ M}$$",
         "That is far below the 0.50 M of each added ion and the 1.5 M of Na^{+}.",
     ])

A02 = dict(KaHNO2=4.0e-4, KaNH4=5.6e-10)
A02["pKaHNO2"] = -log10(A02["KaHNO2"])
A02["pKaNH4"] = -log10(A02["KaNH4"])
item(id="a02", s="AB",
     stem="The acid-dissociation constants of HNO_2(aq) and NH_4^{+}(aq) are given in the table. Which of the following "
          "mixtures is a buffer with a pH of approximately 9?",
     table=[["Acid", "$K_a$"], ["HNO_2(aq)", r"$4.0 \times 10^{-4}$"], ["NH_4^{+}(aq)", r"$5.6 \times 10^{-10}$"]],
     eimg="a02x", ealt="A pH scale from 0 to 14 with the pKa of HNO2 (3.4) and of NH4+ (9.25) marked, each with the pH range "
                       "where its pair buffers.",
     choices=[
         C("100. mL of 0.10 M NH_4Cl and 50. mL of 0.10 M NaOH", True),
         C("100. mL of 0.10 M HNO_2 and 50. mL of 0.10 M NaOH", False,
           r"This is a buffer (equal HNO_2 and NO_2^{-}), but a buffer's pH is near the $\mathrm{p}K_a$ of its acid. Find the "
           r"$\mathrm{p}K_a$ of HNO_2 from its $K_a$."),
         C("100. mL of 0.10 M NH_4Cl and 100. mL of 0.10 M NaOH", False,
           "Equal moles of NaOH turn all of the NH_4^{+} into NH_3. With no NH_4^{+} left there is no acid member, so it is not a buffer."),
         C("100. mL of 0.10 M NaNO_2 and 50. mL of 0.10 M NaOH", False,
           "NO_2^{-} and OH^{-} are both bases. A buffer needs a weak acid and its conjugate base together."),
     ],
     explain=[
         L(r"A buffer needs a weak acid and its conjugate base, and its pH is close to the $\mathrm{p}K_a$ of the acid: "
           r"$$\mathrm{p}K_a(\mathrm{NH}_4^{+}) = -\log(5.6 \times 10^{-10}) = <<nh4>>$$ while $\mathrm{p}K_a(\mathrm{HNO}_2) = <<hno2>>$.",
           nh4="%.2f" % A02["pKaNH4"], hno2="%.1f" % A02["pKaHNO2"]),
         r"$$100.\,\cancel{\text{mL}} \times \frac{0.10\text{ mmol NH}_4^{+}}{1\,\cancel{\text{mL}}} = 10.\text{ mmol NH}_4^{+}$$"
         r"$$50.\,\cancel{\text{mL}} \times \frac{0.10\text{ mmol OH}^{-}}{1\,\cancel{\text{mL}}} = 5.0\text{ mmol OH}^{-}$$",
         r"The OH^{-} turns half of the NH_4^{+} into NH_3, leaving 5.0 mmol NH_4^{+} and 5.0 mmol NH_3: a buffer with "
         r"$\mathrm{pH} \approx \mathrm{p}K_a \approx 9$.",
     ])

# a03: pK_a from a weak acid titration curve (half-equivalence)
A03 = dict(pKa=5.2, Ca=0.100, Va=25.0, Cb=0.100)
item(id="a03", s="AB",
     stem="A 25.0 mL sample of a weak monoprotic acid, HA, is titrated with 0.100 M NaOH(aq). The pH curve is shown. "
          r"On the basis of the curve, the $\mathrm{p}K_a$ of HA is closest to",
     img="a03", alt="A titration curve: the pH starts near 3, rises slowly through a flat region, jumps steeply at 25 mL of NaOH, "
                    "and levels off near 12.5. At 12.5 mL the pH is about 5.",
     choices=[
         C("3", False,
           r"The starting pH depends on both $K_a$ and the concentration of the acid. Where on the curve are [HA] and [A^{-}] equal?"),
         C("5", True),
         C("9", False,
           "At the equivalence point all the HA has become A^{-}, and the pH is set by A^{-} reacting with water. "
           r"$\mathrm{p}K_a$ is read at a different point."),
         C("12", False,
           "That is the pH after extra NaOH has been added; it tells you about the excess OH^{-}, not about HA."),
     ],
     explain=[
         "The equivalence point is at 25.0 mL, so the half-equivalence point is at 12.5 mL. There half the HA has become "
         r"A^{-}, so $[\mathrm{HA}] = [\mathrm{A}^{-}]$:",
         r"$$\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A}^{-}]}{[\mathrm{HA}]} = \mathrm{p}K_a + \log 1 = \mathrm{p}K_a$$",
         r"The pH at 12.5 mL is about 5, so $\mathrm{p}K_a \approx 5$.",
     ])

# a04: what was titrated, from an equivalence point below 7
A04 = dict(pKb=4.75, Cb=0.100, Vb=25.0, Ca=0.100)
item(id="a04", s="AB",
     stem="A student titrates a 25.0 mL sample of a base with 0.100 M HCl(aq) and plots the results. Which of the following "
          "statements best explains the experimental findings?",
     img="a04", alt="A titration curve of pH against volume of HCl added: the pH starts near 11, falls slowly, drops steeply at "
                    "25 mL through a midpoint near pH 5, and levels off near 1.5.",
     choices=[
         C("A weak base was titrated with a strong acid, as shown by the equivalence point below pH 7.", True),
         C("A strong base was titrated with a strong acid, as shown by the equivalence point at pH 7.", False,
           "Read the pH at the middle of the steep drop, where the equivalence point is. Is it 7?"),
         C("A strong base was titrated with a strong acid, as shown by the equivalence point below pH 7.", False,
           "A strong acid and a strong base leave a neutral salt at equivalence (pH 7). An equivalence point below 7 means an "
           "acidic particle is left in the flask."),
         C("A weak base was titrated with a strong acid, as shown by the starting pH above 7 for this weak base.", False,
           "Every base starts above pH 7, strong or weak, so a starting pH above 7 cannot show the base is weak. Which part "
           "of the curve does show it?"),
     ],
     explain="The steep drop is centred near pH 5, so the equivalence point is below 7. At equivalence the flask holds the "
             "conjugate acid of the base (for example NH_4^{+} from NH_3), which gives H^{+} to water and makes the solution "
             "acidic. That happens only when the base titrated was weak.")

# a05 and a06: HNO3 titrated with KOH, labelled points (the same figure; far apart)
A05 = dict(Ca=0.050, Va=50.0, Cb=0.10, VS=40.0)
nA = A05["Ca"] * A05["Va"]
nB = A05["Cb"] * A05["VS"]
Vt = A05["Va"] + A05["VS"]
A05.update(K=nB / Vt, NO3=nA / Vt, OH=(nB - nA) / Vt)
A05["H"] = 1e-14 / A05["OH"]
A05["Veq"] = nA / A05["Cb"]
assert A05["K"] > 0.01 and A05["NO3"] > 0.01 and A05["OH"] > 0.01 and A05["H"] < 0.01
assert abs(A05["Veq"] - 25.0) < 1e-9
item(id="a05", s="AB",
     stem="A 50.0 mL sample of HNO_3(aq) is titrated with 0.10 M KOH(aq), and the pH is plotted against the volume of KOH "
          "added. At the point labelled S on the curve, which of the following ions are present in the mixture at a "
          "concentration greater than 0.01 M?",
     img="a05", alt="A strong acid titration curve with four labelled points: P at the start (pH about 1.3), Q at 15 mL, R at "
                    "the equivalence point at 25 mL (pH 7), and S at 40 mL, past the equivalence point (pH about 12).",
     choices=[
         C("K^{+} and NO_3^{-} only", False,
           "That is true at the equivalence point. At S, more KOH has been added than the HNO_3 can use up. What is left over?"),
         C("K^{+}, NO_3^{-} and H^{+} only", False,
           "Past the equivalence point all the H^{+} from HNO_3 has reacted; the pH at S is above 7."),
         C("K^{+}, NO_3^{-} and OH^{-} only", True),
         C("K^{+}, NO_3^{-}, H^{+} and OH^{-}", False,
           r"H^{+} and OH^{-} cannot both be above 0.01 M: their product is $K_w = 1.0 \times 10^{-14}$."),
     ],
     explain=[
         "At the equivalence point R (25.0 mL) the moles of KOH equal the moles of HNO_3. Moles of each (0.10 M is 0.10 mmol per mL):",
         r"$$25.0\,\cancel{\text{mL}} \times \frac{0.10\text{ mmol}}{1\,\cancel{\text{mL}}} = 2.5\text{ mmol HNO}_3$$"
         r"$$40.0\,\cancel{\text{mL}} \times \frac{0.10\text{ mmol}}{1\,\cancel{\text{mL}}} = 4.0\text{ mmol KOH at S}$$",
         L(r"The OH^{-} left over is $4.0 - 2.5 = 1.5\text{ mmol}$ in $50.0 + 40.0 = 90.0\text{ mL}$: "
           r"$$[\mathrm{OH}^{-}] = \frac{1.5\text{ mmol}}{90.0\text{ mL}} = <<oh>>\text{ M}$$",
           oh=fmt(A05["OH"])),
         L(r"$[\mathrm{K}^{+}] = \frac{4.0}{90.0} = <<k>>\text{ M}$ and $[\mathrm{NO}_3^{-}] = \frac{2.5}{90.0} = <<no3>>\text{ M}$ "
           r"(spectators), while $[\mathrm{H}^{+}] = \frac{K_w}{[\mathrm{OH}^{-}]} \approx 6 \times 10^{-13}\text{ M}$.",
           k=fmt(A05["K"]), no3=fmt(A05["NO3"])),
     ])
assert 5.5e-13 < A05["H"] < 6.5e-13

item(id="a06", s="AB",
     stem="A 50.0 mL sample of HNO_3(aq) is titrated with 0.10 M KOH(aq), giving the curve shown. A second student titrates "
          "an identical 50.0 mL sample of the HNO_3 with 0.20 M KOH(aq) instead. How would the second student's curve differ "
          "from the curve shown?",
     img="a05", alt="A strong acid titration curve with four labelled points: P at the start (pH about 1.3), Q at 15 mL, R at "
                    "the equivalence point at 25 mL (pH 7), and S at 40 mL, past the equivalence point (pH about 12).",
     choices=[
         C("The equivalence point would be reached at %.1f mL instead of %.1f mL." % (A05["Veq"] / 2, A05["Veq"]), True),
         C("The pH at the equivalence point would be higher than 7.", False,
           "The flask still holds only K^{+} and NO_3^{-} at equivalence, and neither reacts with water. The titrant's "
           "concentration does not change what is in the flask there."),
         C("The starting pH would be higher than in the curve shown.", False,
           "Before any KOH is added the flask holds only the HNO_3, which is the same in both titrations."),
         C("The equivalence point would be reached at %.1f mL instead of %.1f mL." % (A05["Veq"] * 2, A05["Veq"]), False,
           "A more concentrated KOH solution delivers more moles of OH^{-} in each mL. Will it take more or fewer mL to deliver the same moles?"),
     ],
     explain=[
         "The moles of HNO_3 are the same, 2.5 mmol (from the first curve, 25.0 mL of 0.10 M KOH), so equivalence needs "
         "2.5 mmol of OH^{-}. At 0.20 M:",
         L(r"$$2.5\,\cancel{\text{mmol OH}^{-}} \times \frac{1\text{ mL}}{0.20\,\cancel{\text{mmol OH}^{-}}} = <<v>>\text{ mL}$$",
           v="%.1f" % (A05["Veq"] / 2)),
         L("That is half of <<v>> mL. The starting pH and the pH at equivalence (7) do not change.", v="%.1f" % A05["Veq"]),
     ])

# a07: strongest acid from an acid-base K below 1
item(id="a07", s="AB",
     stem=r"HA(aq) + B^{-}(aq) ⇌ HB(aq) + A^{-}(aq) &nbsp;&nbsp; $K_{\mathrm{eq}} = 3.2 \times 10^{-3}$<br>"
          "Based on the information above, which of the following is the strongest acid?",
     eimg="a07x", ealt="The reaction with the proton moving from HA to B- drawn as an arrow; a much bigger arrow shows the reverse "
                       "direction, with HB giving its proton to A-, labelled favoured because K is less than 1.",
     choices=[
         C("HA(aq)", False,
           r"An acid-base equilibrium favours the side with the weaker acid. With $K_{\mathrm{eq}} < 1$, which side is favoured, "
           "and so which acid is weaker?"),
         C("B^{-}(aq)", False,
           "B^{-} has no proton to give: it is a base in this reaction. Compare the two acids, HA and HB."),
         C("HB(aq)", True),
         C("A^{-}(aq)", False,
           "A^{-} accepts a proton here; it is a base, not an acid. Compare the two acids, HA and HB."),
     ],
     explain=r"$K_{\mathrm{eq}} < 1$, so the reactants are favoured: the proton stays mostly on HA. HB gives its proton to "
             "A^{-} more readily than HA gives its proton to B^{-}, so HB is the stronger acid. An acid-base equilibrium always "
             "favours the side with the weaker acid and the weaker base.")

# a08: the buffer reaction that uses up added OH-
item(id="a08", s="AB",
     stem="A student prepares a buffer by combining 100 mL of 0.20 M HF(aq) and 100 mL of 0.20 M NaF(aq). Which equation "
          "represents the reaction that best explains why adding a few drops of 1.0 M NaOH(aq) does not significantly "
          "change the pH of the solution?",
     img="a08", alt="A particle view of the buffer: HF molecules, F- ions and Na+ ions, with a drop of NaOH solution carrying "
                    "OH- ions falling in.",
     choices=[
         C("HF + OH^{-} → F^{-} + H_2O", True),
         C("Na^{+} + OH^{-} → NaOH", False,
           "NaOH is a strong base: in water it stays as Na^{+} and OH^{-}. Na^{+} does not use up OH^{-}."),
         C("H^{+} + OH^{-} → H_2O", False,
           "HF is a weak acid, so the buffer has very little free H^{+}. The OH^{-} reacts with the particle that is present "
           "in large amounts and can give it a proton."),
         C("F^{-} + H_2O → HF + OH^{-}", False,
           "This makes more OH^{-}; it would not resist the added base. Which member of the buffer can use up OH^{-}?"),
     ],
     explain=r"The buffer holds large, equal amounts of HF (the acid member) and F^{-} (the base member). Added OH^{-} takes a "
             r"proton from HF: HF + OH^{-} → F^{-} + H_2O. The strong base is replaced by the weak base F^{-}, and the ratio "
             r"$\frac{[\mathrm{F}^{-}]}{[\mathrm{HF}]}$ changes only a little, so the pH barely moves.")

# ---------------------------------------------------------------- kinetics

item(id="k01", s="KI",
     stem="Mg(s) + 2 HCl(aq) → MgCl_2(aq) + H_2(g)<br>"
          "A student studies the rate of the reaction above by collecting the H_2(g) produced. In both trials the HCl is in "
          "excess. The volume of H_2 is plotted against time for two trials. Which of the following best explains the "
          "results of trial 2 compared with trial 1?",
     img="k01", alt="Volume of H2 against time. Both curves level off at 60 mL; trial 2 rises much more steeply and levels off "
                    "after about 2 minutes, trial 1 after about 5 minutes.",
     choices=[
         C("Trial 2 used more concentrated HCl(aq).", True),
         C("Trial 2 used a smaller mass of Mg.", False,
           "Mg is the limiting reactant, so its mass sets the final volume of H_2. Both trials end at the same volume."),
         C("Trial 2 was run at a lower temperature.", False,
           "At a lower temperature fewer collisions have enough energy, so the reaction would be slower. Compare the slopes."),
         C("Trial 2 was run in a larger flask.", False,
           "The reaction happens where HCl meets the surface of the Mg; the size of the flask does not change how often they collide."),
     ],
     explain="Trial 2 is faster (steeper start) but makes the same 60 mL of H_2, so it used the same mass of Mg, the limiting "
             "reactant. More concentrated HCl means more HCl particles strike the Mg surface each second, so the rate is "
             "higher while the amount of product is unchanged.")

K02 = dict(a=2, b=1, fA=0.5, fB=3)
K02["f"] = K02["fA"] ** K02["a"] * K02["fB"] ** K02["b"]
assert abs(K02["f"] - 0.75) < 1e-12
item(id="k02", s="KI",
     stem=r"The rate law for the reaction 2 NO(g) + 2 H_2(g) → N_2(g) + 2 H_2O(g) is $\text{rate} = k[\mathrm{NO}]^{2}[\mathrm{H}_2]$. "
          "By what factor does the rate change if [NO] is halved and [H_2] is tripled?",
     img="k02", alt="Two boxes of the same size: before, 4 NO molecules and 2 H2 molecules; after, 2 NO molecules and 6 H2 molecules.",
     choices=[
         C(r"$\frac{1}{12}$", False,
           "Tripling [H_2] triples the rate; it does not divide it by 3."),
         C(r"$\frac{3}{4}$", True),
         C(r"$\frac{3}{2}$", False,
           r"[NO] is squared in the rate law, so halving it changes the rate by a factor of $\left(\frac{1}{2}\right)^{2}$, "
           r"not $\frac{1}{2}$."),
         C(r"$\frac{9}{2}$", False,
           "Check which concentration carries the exponent 2: it is [NO], not [H_2]."),
     ],
     explain=[
         "Put each change into the rate law, raised to its exponent:",
         r"$$\frac{\text{rate}_{\text{new}}}{\text{rate}_{\text{old}}} = \left(\frac{1}{2}\right)^{2} \times (3)^{1}"
         r" = \frac{1}{4} \times 3 = \frac{3}{4}$$",
         "The rate falls to three quarters of its old value.",
     ])

item(id="k03", s="KI",
     stem="NO_2(g) + CO(g) → NO(g) + CO_2(g)<br>"
          "At high temperature the reaction above happens in a single step, when one O atom moves from NO_2 to CO. "
          "Which of the following orientations of collision between NO_2 and CO is most likely to be effective?",
     img="k03", alt="Key: a dark circle is N, a white circle is O, a grey circle is C. NO2 is drawn bent, with N between two O atoms.",
     grid=True,
     choices=[
         C("The C end of CO strikes an O atom of NO_2.", True, "", img="k03a",
           alt="CO, carbon end first, moving toward one of the O atoms of NO2."),
         C("The O end of CO strikes an O atom of NO_2.", False,
           "In CO_2 the new bond is from carbon to the transferred O atom. The O end of CO is already bonded; which atom of "
           "CO must meet the O?", img="k03b", alt="CO, oxygen end first, moving toward one of the O atoms of NO2."),
         C("The C end of CO strikes the N atom of NO_2.", False,
           "NO_2 has to lose an O atom, not its N. A collision at the N cannot pass an O atom to CO.",
           img="k03c", alt="CO, carbon end first, moving toward the N atom of NO2."),
         C("The O end of CO strikes the N atom of NO_2.", False,
           "Neither end of this collision is right: the O atom of NO_2 must move to the carbon of CO.",
           img="k03d", alt="CO, oxygen end first, moving toward the N atom of NO2."),
     ],
     explain="An O atom moves from NO_2 to CO, and the new bond forms between that O and the carbon of CO. A collision can "
             "only make that bond if the carbon end of CO hits an O atom of NO_2. Collisions with the wrong orientation "
             "bounce apart unchanged, even with enough energy.")

item(id="k04", s="KI",
     stem="2 NO_2Cl(g) → 2 NO_2(g) + Cl_2(g)<br>"
          "The mechanism proposed for the reaction above is<br>"
          "Step 1: NO_2Cl(g) → NO_2(g) + Cl(g) &nbsp; (slow)<br>"
          "Step 2: NO_2Cl(g) + Cl(g) → NO_2(g) + Cl_2(g) &nbsp; (fast)<br>"
          "Which of the following rate laws is consistent with the proposed mechanism?",
     eimg="k04x", ealt="An energy profile with two peaks. The first peak, step 1, is much higher: it is the slow step that sets the rate.",
     choices=[
         C(r"$\text{Rate} = k[\mathrm{NO}_2\mathrm{Cl}]$", True),
         C(r"$\text{Rate} = k[\mathrm{NO}_2\mathrm{Cl}]^{2}$", False,
           "The coefficients of the overall equation do not give the rate law. Use the slow step: which particles collide (or break apart) in it?"),
         C(r"$\text{Rate} = k[\mathrm{NO}_2\mathrm{Cl}][\mathrm{Cl}]$", False,
           "That is the rate law of the fast step. The slowest step limits the overall rate."),
         C(r"$\text{Rate} = k\frac{[\mathrm{NO}_2]^{2}[\mathrm{Cl}_2]}{[\mathrm{NO}_2\mathrm{Cl}]^{2}}$", False,
           "That is the equilibrium expression, products over reactants, not a rate law. A rate law uses the reactants of the slow step."),
     ],
     explain=r"The slow first step limits the rate of the whole reaction. It is unimolecular, NO_2Cl → NO_2 + Cl, so its rate "
             r"law is $\text{rate} = k[\mathrm{NO}_2\mathrm{Cl}]$. The fast second step follows as soon as Cl forms and does not "
             r"affect the rate.")

item(id="k05", s="KI",
     stem=r"2 NO(g) + Br_2(g) → 2 NOBr(g) &nbsp;&nbsp; $\Delta H^{\circ} = -47" + RXN + "$<br>"
          "The proposed mechanism is<br>"
          "Step 1: NO(g) + Br_2(g) ⇌ NOBr_2(g) &nbsp; (fast)<br>"
          "Step 2: NOBr_2(g) + NO(g) → 2 NOBr(g) &nbsp; (slow)<br>"
          "Which of the following reaction energy profiles best corresponds to the proposed mechanism?",
     grid=True,
     choices=[
         C("Two peaks, the second higher above the valley; products below reactants", True, "", img="k05a",
           alt="Energy profile with two peaks: a small first peak, a valley, then a larger second peak; the products end lower than the reactants."),
         C("Two peaks, the first higher; products below reactants", False,
           "The slow step has the larger activation energy, measured from where that step starts. Which step is slow here?",
           img="k05b", alt="Energy profile with two peaks: a large first peak, a valley, then a small second peak; the products end lower than the reactants."),
         C("One peak; products below reactants", False,
           "A two-step mechanism has an intermediate (NOBr_2). It sits in a valley between two peaks.",
           img="k05c", alt="Energy profile with a single peak; the products end lower than the reactants."),
         C("Two peaks, the second higher; products above reactants", False,
           r"The overall reaction is exothermic ($\Delta H^{\circ}$ is negative). Where must the products end compared with the reactants?",
           img="k05d", alt="Energy profile with two peaks, the second larger; the products end higher than the reactants."),
     ],
     explain=r"Two steps mean two peaks with the intermediate NOBr_2 in the valley between them. The slow step has the larger "
             r"activation energy, so the second peak rises further above the valley than the first rises above the reactants. "
             r"$\Delta H^{\circ} < 0$, so the products end below the reactants.")

item(id="k06", s="KI",
     stem="CaCO_3(s) + 2 HCl(aq) → CaCl_2(aq) + H_2O(l) + CO_2(g)<br>"
          "A student adds 5.0 g of marble chips, CaCO_3(s), to 100 mL of 1.0 M HCl(aq) at 20 °C in a flask and collects the "
          "CO_2 in a balloon. Which of the following changes will most likely increase the rate of the reaction?",
     img="k06", alt="A flask of hydrochloric acid with marble chips at the bottom and a balloon over the mouth collecting gas.",
     choices=[
         C("Warming the HCl(aq) to 40 °C first", True),
         C("Using 200 mL of the HCl(aq) instead of 100 mL", False,
           "The concentration of the acid, not its volume, decides how often HCl particles strike the chips. More of the "
           "same solution does not make collisions more frequent."),
         C("Using 5.0 g of larger marble chips", False,
           "Larger chips of the same total mass expose less surface, so fewer collisions can happen at once."),
         C("Adding 100 mL of water to the HCl(aq) first", False,
           "Water dilutes the acid, so HCl particles strike the chips less often."),
     ],
     explain="At a higher temperature the particles move faster, collide more often, and a larger fraction of collisions have "
             "at least the activation energy, so the rate increases. Volume of acid does not matter; larger chips (less "
             "surface) and dilution slow the reaction.")

# k08: initial rates give the rate law; the slow step of a mechanism must match it (rate = k[RBr]^1 [OH-]^0)
K08 = dict(rbr=(0.10, 0.20, 0.10), oh=(0.10, 0.10, 0.20), k=1.0e-2, m=1, n=0)
K08["rate"] = tuple(K08["k"] * a ** K08["m"] * b ** K08["n"] for a, b in zip(K08["rbr"], K08["oh"]))
assert [round(r * 1e3, 6) for r in K08["rate"]] == [1.0, 2.0, 1.0]
item(id="k08", s="KI",
     stem="(CH_3)_3CBr(aq) + OH^{-}(aq) → (CH_3)_3COH(aq) + Br^{-}(aq)<br>"
          "The initial rate of the reaction above was measured in three trials at the same temperature. Two mechanisms "
          "have been proposed.<br>"
          "Mechanism 1: (CH_3)_3CBr + OH^{-} → (CH_3)_3COH + Br^{-} &nbsp; (a single step)<br>"
          "Mechanism 2, step 1: (CH_3)_3CBr → (CH_3)_3C^{+} + Br^{-} &nbsp; (slow)<br>"
          "Mechanism 2, step 2: (CH_3)_3C^{+} + OH^{-} → (CH_3)_3COH &nbsp; (fast)<br>"
          "Which mechanism is consistent with the data, and why?",
     table=[["Trial", "Initial [(CH_3)_3CBr] (M)", "Initial [OH^{-}] (M)", "Initial rate (M/s)"],
            ["1", "0.10", "0.10", r"$1.0 \times 10^{-3}$"],
            ["2", "0.20", "0.10", r"$2.0 \times 10^{-3}$"],
            ["3", "0.10", "0.20", r"$1.0 \times 10^{-3}$"]],
     eimg="k08x", ealt="From the data, rate = k[(CH3)3CBr]. Mechanism 1's single step would give rate = k[(CH3)3CBr][OH-]: it "
                       "does not fit. Mechanism 2's slow step gives rate = k[(CH3)3CBr]: it fits.",
     choices=[
         C("Mechanism 2, because its slow step has only (CH_3)_3CBr as a reactant, as the data require.", True),
         C("Mechanism 1, because a single step that matches the balanced equation is the simplest possible mechanism.", False,
           "Compare trials 1 and 3: doubling [OH^{-}] leaves the rate unchanged. In a single step with OH^{-} in it, doubling "
           "[OH^{-}] would double the rate."),
         C("Mechanism 2, because the two steps of Mechanism 2 add up to the balanced equation for the overall reaction.", False,
           "True, but Mechanism 1 adds up to the overall equation too, so that cannot decide. Compare the rate law from the "
           "data with each slow step."),
         C("Neither mechanism, because OH^{-} is a reactant in the overall equation, so it must appear in the rate law.", False,
           "A rate law comes from experiment, not from the balanced equation. OH^{-} reacts only in the fast step, after the "
           "slow step, so it does not change the rate."),
     ],
     explain=[
         "First find the rate law from the data. From trial 1 to trial 2, [(CH_3)_3CBr] doubles and the rate doubles, so "
         "the reaction is first order in (CH_3)_3CBr:",
         r"$$\frac{\text{rate}_2}{\text{rate}_1} = \frac{2.0 \times 10^{-3}\,\cancel{\text{M/s}}}{1.0 \times 10^{-3}\,"
         r"\cancel{\text{M/s}}} = 2 = \left(\frac{0.20\,\cancel{\text{M}}}{0.10\,\cancel{\text{M}}}\right)^{1}$$",
         r"From trial 1 to trial 3, [OH^{-}] doubles and the rate does not change, so the reaction is zero order in OH^{-}: "
         r"$\text{rate} = k[(\mathrm{CH}_3)_3\mathrm{CBr}]$.",
         r"Mechanism 1's single step would give $\text{rate} = k[(\mathrm{CH}_3)_3\mathrm{CBr}][\mathrm{OH}^{-}]$: it does "
         r"not fit. The slow step of Mechanism 2 has only (CH_3)_3CBr as a reactant, so it gives "
         r"$\text{rate} = k[(\mathrm{CH}_3)_3\mathrm{CBr}]$: it fits. OH^{-} reacts only in the fast second step, so more "
         r"OH^{-} does not speed up the reaction.",
     ])

# ---------------------------------------------------------------- gases and KMT
# Gas-law explanations use the class's Modeling Chemistry PVnT table: mark what is constant and what changes, then
# multiply by one factor per change, with the larger or smaller number on top as the collisions demand.

G01 = dict(T1=300, T2=600, P1=1.0, P2=3.0)
G01["f"] = (G01["P1"] / G01["P2"]) * (G01["T2"] / G01["T1"])
assert G01["f"] < 1 and abs(G01["f"] - 2 / 3) < 1e-12
item(id="g01", s="GA",
     stem="A sample of an ideal gas is in a cylinder sealed with a movable piston. The gas is heated from 300 K to 600 K, and at "
          "the same time the pressure on the gas is increased from 1.0 atm to 3.0 atm. Which of the following must occur, and why?",
     img="g01", alt="A cylinder with a piston: before, the gas is at 300 K and 1.0 atm; after, at 600 K and 3.0 atm with the volume marked as unknown.",
     choices=[
         C("The volume decreases, because $P$ triples while $T$ only doubles.", True),
         C("The volume increases, because the temperature of the gas is higher.", False,
           "Heating alone would increase the volume, but the pressure also changes. Make a PVnT table: $n$ is constant, $T$ "
           "doubles and $P$ triples. Find the factor for each change, then multiply."),
         C("The volume stays the same, because both $P$ and $T$ increase.", False,
           "The two changes cancel only if they change by the same factor. Here $T$ doubles and $P$ triples."),
         C("The volume cannot be predicted without the moles of gas.", False,
           "The cylinder is sealed, so $n$ stays the same: in a PVnT table its column says constant, and it has no factor."),
     ],
     explain=[
         pvnt(["1.0 atm", "$V_1$", "constant", "300 K"],
              ["3.0 atm", "$V_2 = ?$", "constant", "600 K"],
              [r"$\uparrow \times 3$", "?", "none (sealed)", r"$\uparrow \times 2$"]),
         r"$T$ doubles: the particles move faster and hit the walls harder and more often, so the gas pushes the piston out. "
         r"$V$ gets larger: the factor has the larger temperature on top, $\frac{600\text{ K}}{300\text{ K}}$.",
         r"$P$ triples: the gas is squeezed until its particles hit each part of the walls three times as often. $V$ gets "
         r"smaller: the factor has the smaller pressure on top, $\frac{1.0\text{ atm}}{3.0\text{ atm}}$.",
         r"$$V_2 = V_1 \times \frac{600\,\cancel{\text{K}}}{300\,\cancel{\text{K}}} \times \frac{1.0\,\cancel{\text{atm}}}{3.0\,"
         r"\cancel{\text{atm}}} = \frac{2}{3}\,V_1$$",
         "The volume ends at two thirds of its starting value: it decreases.",
     ])

G07 = dict(m_cu=100.0, c_cu=0.385, T_cu=95.0, m_w=50.0, c_w=4.18, T_w=23.0)
G07["Tf"] = (G07["m_cu"] * G07["c_cu"] * G07["T_cu"] + G07["m_w"] * G07["c_w"] * G07["T_w"]) / (G07["m_cu"] * G07["c_cu"] + G07["m_w"] * G07["c_w"])
G07["q_cu"] = G07["m_cu"] * G07["c_cu"] * (G07["T_cu"] - G07["Tf"])
G07["q_w"] = G07["m_w"] * G07["c_w"] * (G07["Tf"] - G07["T_w"])
assert abs(G07["Tf"] - 34.2) < 1e-9 and abs(G07["q_cu"] - G07["q_w"]) < 1e-9 and abs(G07["q_cu"] - 2340.8) < 1e-9
item(id="g07", s="GA",
     stem="A 100.0 g block of copper at 95.0 °C is placed in 50.0 g of water at 23.0 °C in an insulated cup. The specific heat "
          "of copper is 0.385 J/(g·°C) and that of water is 4.18 J/(g·°C). When the temperature stops changing, the copper "
          "and the water are both at 34.2 °C. Which of the following is true at that point?",
     img="g07", alt="Before: a hot copper block at 95.0 °C above an insulated cup of water at 23.0 °C. After: the block is in the "
                    "water, and the thermometer reads 34.2 °C.",
     choices=[
         C("The copper atoms and the water molecules have the same average kinetic energy.", True),
         C("The water molecules have a greater average kinetic energy, because water has the larger specific heat.", False,
           "Specific heat is the energy needed to warm 1 g by 1 °C, not the kinetic energy of the particles. Average "
           "kinetic energy depends only on temperature."),
         C("The copper atoms have a greater average kinetic energy, because the copper started at a higher temperature.", False,
           "The starting temperatures no longer matter: collisions passed energy from the copper to the water until the two "
           "temperatures were equal."),
         C("The copper lost more energy than the water gained, because the temperature of the copper changed more.", False,
           "No energy escapes an insulated cup, so the copper lost exactly what the water gained. Its temperature changed "
           "more because copper has the smaller specific heat."),
     ],
     explain=[
         "The temperature stops changing when the copper and the water reach thermal equilibrium. Until then the copper "
         "atoms, with the greater average kinetic energy, collided with water molecules and passed energy to them. Now both "
         "are at 34.2 °C, and the average kinetic energy of the particles is proportional to the Kelvin temperature, so the "
         "copper atoms and the water molecules have the same average kinetic energy.",
         "The energy the copper lost equals the energy the water gained, although the copper cooled by 60.8 °C and the water "
         "warmed by only 11.2 °C:",
         L(r"$$q_{\text{lost by copper}} = (100.0\,\cancel{\text{g}})\left(0.385\,\frac{\text{J}}{\cancel{\text{g}}\cdot\cancel{\text{°C}}}\right)"
           r"(60.8\,\cancel{\text{°C}}) = <<qc>> \times 10^{3}\text{ J}$$"
           r"$$q_{\text{gained by water}} = (50.0\,\cancel{\text{g}})\left(4.18\,\frac{\text{J}}{\cancel{\text{g}}\cdot\cancel{\text{°C}}}\right)"
           r"(11.2\,\cancel{\text{°C}}) = <<qw>> \times 10^{3}\text{ J}$$", qc=fmt(G07["q_cu"] / 1000, 3), qw=fmt(G07["q_w"] / 1000, 3)),
     ])

G03 = dict(P1=1.00, T1=300.0, P2=0.250, T2=240.0)
G03["f"] = (G03["P1"] / G03["P2"]) * (G03["T2"] / G03["T1"])
G03["fP"] = G03["P1"] / G03["P2"]
G03["fTinv"] = (G03["P1"] / G03["P2"]) * (G03["T1"] / G03["T2"])
G03["finv"] = (G03["P2"] / G03["P1"]) * (G03["T1"] / G03["T2"])
assert abs(G03["f"] - 3.2) < 1e-12
item(id="g03", s="GA",
     stem="A helium weather balloon is released at the ground, where the pressure is 1.00 atm and the temperature is 300. K. "
          "It rises to an altitude where the pressure is 0.250 atm and the temperature is 240. K. If the balloon stretches "
          "freely, what happens to its volume?",
     img="g03", alt="A balloon at the ground at 1.00 atm and 300. K, and the same balloon high in the air at 0.250 atm and 240. K, its size marked unknown.",
     choices=[
         C("The volume will increase by a factor of %.2f." % G03["fP"], False,
           "The pressure change alone gives this factor, but the gas also cools. In your PVnT table $T$ falls too, and that "
           "factor makes the volume smaller."),
         C("The volume will increase by a factor of %.2f." % G03["f"], True),
         C("The volume will increase by a factor of %.2f." % G03["fTinv"], False,
           "Check the temperature factor: cooler, slower atoms hit the balloon less hard and less often, so the balloon "
           "shrinks. That factor must be less than 1, with the smaller temperature on top."),
         C("The volume will decrease to %s of its original value." % fmt(G03["finv"], 3), False,
           "A lower outside pressure lets a gas expand. Check that your pressure factor makes the volume larger, with the "
           "larger pressure on top."),
     ],
     explain=[
         pvnt(["1.00 atm", "$V_1$", "constant", "300. K"],
              ["0.250 atm", "$V_2 = ?$", "constant", "240. K"],
              [r"$\downarrow$ to a quarter", "?", "none", r"$\downarrow$"]),
         r"$P$ outside falls to a quarter: the helium atoms need to hit the balloon only a quarter as often to hold it out, so "
         r"the balloon stretches. $V$ gets larger: larger pressure on top, $\frac{1.00\text{ atm}}{0.250\text{ atm}}$.",
         r"$T$ falls: the atoms move more slowly and hit the balloon less hard and less often, so it shrinks a little. "
         r"$V$ gets smaller: smaller temperature on top, $\frac{240.\text{ K}}{300.\text{ K}}$.",
         L(r"$$V_2 = V_1 \times \frac{1.00\,\cancel{\text{atm}}}{0.250\,\cancel{\text{atm}}} \times \frac{240.\,\cancel{\text{K}}}"
           r"{300.\,\cancel{\text{K}}} = <<f>>\,V_1$$", f="%.2f" % G03["f"]),
     ])

item(id="g04", s="GA",
     stem="A 0.50 mol sample of CH_4(g) and a 0.50 mol sample of SO_2(g) are placed separately in two identical rigid containers "
          "at 25 °C. Each container has the same pinhole opening. Which gas will escape faster through the pinhole, and why?",
     img="g04", alt="Two identical containers with a pinhole: one holds small CH4 molecules (16.0 g/mol), the other larger SO2 molecules (64.1 g/mol).",
     choices=[
         C("CH_4, because its molecules move at a higher average speed than SO_2 molecules.", True),
         C("SO_2, because its molecules have a higher average kinetic energy than CH_4.", False,
           r"At the same temperature all gases have the same average kinetic energy. With $\text{KE} = \frac{1}{2}mv^{2}$ the "
           r"same, which molecules must move faster?"),
         C("Both at the same rate, because their molecules have the same average kinetic energy.", False,
           r"Equal kinetic energy does not mean equal speed. With $\text{KE} = \frac{1}{2}mv^{2}$ the same for both, the "
           r"lighter molecule must be faster."),
         C("SO_2, because its larger molecules strike the walls of the container more often.", False,
           "Heavier molecules move more slowly at the same temperature, so they reach the pinhole less often, not more."),
     ],
     explain=[
         "At 25 °C both gases have the same average kinetic energy: the Kelvin temperature is proportional to the average "
         "kinetic energy of the particles, whatever the gas.",
         r"Kinetic energy depends on both mass and speed, $\text{KE} = \frac{1}{2}mv^{2}$. A CH_4 molecule (16.0 g/mol) has "
         r"much less mass than an SO_2 molecule (64.1 g/mol), so to have the same kinetic energy it must move faster, on average.",
         "Faster molecules cross the container and hit its walls more often, so CH_4 molecules reach the pinhole more often "
         "and more of them escape each second: CH_4 escapes faster.",
     ])

item(id="g05", s="GA",
     stem="The diagram shows the distribution of speeds of the atoms in samples of He(g) and Ar(g) at the same temperature. "
          "Which of the following is a correct interpretation of the diagram?",
     img="g05", alt="Fraction of atoms against speed. Curve Y is tall and narrow with its peak at a low speed; curve X is lower "
                    "and much broader with its peak at a high speed.",
     choices=[
         C("Curve X is He, because lighter atoms move faster at the same temperature.", True),
         C("Curve Y is He, because its taller peak means it contains more atoms.", False,
           "The number of atoms is the area under a curve, not the height of its peak. Where along the speed axis is each peak?"),
         C("Curve X is Ar, because heavier atoms have a higher average kinetic energy.", False,
           r"At the same temperature both gases have the same average kinetic energy. A heavier atom must move more slowly to "
           r"have the same $\frac{1}{2}mv^{2}$."),
         C("The atoms in sample X have the greater average kinetic energy.", False,
           "Both samples are at the same temperature, so their average kinetic energies are equal. What the curves show is speed."),
     ],
     explain=r"At the same temperature He and Ar atoms have the same average kinetic energy, $\frac{1}{2}mv^{2}$. He (4.0 g/mol) "
             r"is ten times lighter than Ar (39.9 g/mol), so its atoms are faster and their speeds more spread out: the broad "
             r"curve X with its peak at a high speed is He.")

G06 = dict(nr=2, np=1 + 3)
G06["f"] = G06["np"] / G06["nr"]
assert G06["f"] == 2
item(id="g06", s="GA",
     stem="2 NH_3(g) → N_2(g) + 3 H_2(g)<br>"
          "Over a hot catalyst the reaction above goes essentially to completion. A sample of NH_3(g) is placed in a previously "
          "evacuated rigid vessel at 800 K with a pressure of $P_1$. What is the pressure in the vessel after the reaction is "
          "complete and the contents are returned to 800 K?",
     img="g06", alt="A rigid vessel at 800 K holding only NH3 molecules, its gauge reading P1.",
     choices=[
         C(r"$\frac{P_1}{2}$", False,
           "Count the moles of gas: 2 mol of NH_3 become $1 + 3 = 4$ mol of gas. More moles in the same volume at the same "
           "temperature means more pressure, not less."),
         C("$P_1$", False,
           "Mass is conserved, but the moles of gas change in this reaction. In a PVnT table $V$ and $T$ are constant and $n$ "
           "changes, so $P$ changes too."),
         C("$2P_1$", True),
         C("$4P_1$", False,
           "Four moles of products form from 2 mol of NH_3, not from 1 mol. The factor for $n$ compares the moles after with "
           "the moles before."),
     ],
     explain=[
         pvnt(["$P_1$", "constant (rigid)", "2 mol", "800 K"],
              ["$P_2 = ?$", "constant", "$1 + 3 = 4$ mol", "800 K"],
              ["?", "none", r"$\uparrow \times 2$", "none"]),
         r"Every 2 NH_3 molecules become 1 N_2 and 3 H_2: twice as many gas particles in the same space at the same "
         r"temperature. Each moves just as fast as before, so twice as many particles hit the walls twice as often. $P$ gets "
         r"larger: the larger number of moles on top.",
         r"$$P_2 = P_1 \times \frac{4\,\cancel{\text{mol}}}{2\,\cancel{\text{mol}}} = 2P_1$$",
     ])

# ---------------------------------------------------------------- thermochemistry and thermodynamics

item(id="t01", s="TH",
     stem="A student measures the heat released when HCl(aq) and NaOH(aq) react in a calorimeter, using the volumes in the "
          "table. Which of the following best explains the relationship between the heat released in the two trials, $X$ and $Y$?",
     table=[["Trial", "Volume of 1.0 M HCl", "Volume of 1.0 M NaOH", "Heat released"],
            ["1", "50.0 mL", "50.0 mL", "$X$"], ["2", "100.0 mL", "100.0 mL", "$Y$"]],
     img="t01", alt="Two foam-cup calorimeters: trial 1 holds 100 mL of mixed solution, trial 2 holds 200 mL.",
     choices=[
         C("$Y = 2X$, because twice as many moles of acid and base react in trial 2.", True),
         C("$Y = X$, because the concentrations of HCl and NaOH are the same in both trials.", False,
           "The same concentrations give the same temperature rise, but the heat released depends on how many moles react. "
           "Count the moles in each trial."),
         C(r"$Y = \frac{X}{2}$, because the heat spreads through twice the mass of solution in trial 2.", False,
           "Spreading the heat through more solution changes the temperature rise, not the heat the reaction releases."),
         C("$Y = 4X$, because the volumes of both of the solutions were doubled.", False,
           "Doubling both volumes doubles the moles of each reactant, so twice as much water forms, not four times as much."),
     ],
     explain=[
         r"$$\text{Trial 1: }0.0500\,\cancel{\text{L}} \times \frac{1.0\text{ mol HCl}}{1\,\cancel{\text{L}}} = 0.050\text{ mol HCl}$$"
         r"$$\text{Trial 2: }0.1000\,\cancel{\text{L}} \times \frac{1.0\text{ mol HCl}}{1\,\cancel{\text{L}}} = 0.10\text{ mol HCl}$$",
         "The NaOH is the same in each trial, so trial 2 forms twice as much water. The heat released is proportional to the "
         "moles that react, so $Y = 2X$. (Both temperature rises are the same: twice the heat is spread through twice the mass.)",
     ])

T02 = dict(dH=852, mAl=2.7, MAl=27.0, mFe=16.0, MFe=160.0)
nAl = T02["mAl"] / T02["MAl"]
nFe = T02["mFe"] / T02["MFe"]
T02["nAl"], T02["nFe"] = nAl, nFe
T02["q"] = nAl / 2 * T02["dH"]
T02["q_noratio"] = nAl * T02["dH"]
T02["q_Fe"] = nFe * T02["dH"]
assert nAl / 2 < nFe                       # Al runs out first
item(id="t02", s="TH",
     stem=r"2 Al(s) + Fe_2O_3(s) → Al_2O_3(s) + 2 Fe(s) &nbsp;&nbsp; $\Delta H^{\circ} = -852" + RXN + "$<br>"
          "In trial 1, 2.7 g of Al (molar mass 27.0 g/mol) is mixed with 16.0 g of Fe_2O_3 (molar mass 160. g/mol). In trial 2, "
          "2.7 g of Al is mixed with 32.0 g of Fe_2O_3. The reactants react as completely as possible, and both trials produce "
          "the same mass of Fe. Which of the following identifies the limiting reactant and the heat released, $q$, in each trial?",
     img="t02", alt="Two crucibles: trial 1 with 2.7 g Al and 16.0 g Fe2O3, trial 2 with 2.7 g Al and 32.0 g Fe2O3.",
     eimg="t02x", ealt="Bars of moles: 0.10 mol Al needs only 0.050 mol Fe2O3; trial 1 has 0.10 mol Fe2O3 and trial 2 has 0.20 mol, so Al runs out first in both.",
     choices=[
         C(r"Limiting reactant: Al; &nbsp;$q = %.0f\text{ kJ}$" % T02["q"], True),
         C(r"Limiting reactant: Al; &nbsp;$q = %.0f\text{ kJ}$" % T02["q_noratio"], False,
           r"Al is limiting, but $\Delta H^{\circ}$ is per mole of reaction as written, and the reaction as written uses 2 mol Al. "
           "How many moles of reaction does 0.10 mol Al make?"),
         C(r"Limiting reactant: Fe_2O_3; &nbsp;$q = %.0f\text{ kJ}$" % T02["q_Fe"], False,
           "Doubling the Fe_2O_3 in trial 2 made no more Fe, so Fe_2O_3 is not what runs out. Which reactant does?"),
         C(r"Limiting reactant: Fe_2O_3; &nbsp;$q = %.0f\text{ kJ}$" % T02["q"], False,
           "Doubling the Fe_2O_3 in trial 2 made no more Fe, so Fe_2O_3 is in excess. Which reactant runs out first?"),
     ],
     explain=[
         r"$$2.7\,\cancel{\text{g Al}} \times \frac{1\text{ mol Al}}{27.0\,\cancel{\text{g Al}}} = 0.10\text{ mol Al}$$"
         r"$$16.0\,\cancel{\text{g Fe}_2\text{O}_3} \times \frac{1\text{ mol Fe}_2\text{O}_3}{160.\,\cancel{\text{g Fe}_2\text{O}_3}}"
         r" = 0.100\text{ mol Fe}_2\text{O}_3$$",
         "0.10 mol Al needs only 0.050 mol Fe_2O_3, so Al runs out first in both trials (which is why the extra Fe_2O_3 of "
         "trial 2 made no more Fe). The heat comes from the moles of reaction:",
         L(r"$$0.10\,\cancel{\text{mol Al}} \times \frac{1\text{ mol}_{\text{rxn}}}{2\,\cancel{\text{mol Al}}} = 0.050\text{ mol}_{\text{rxn}}$$"
           r"$$q = 0.050\,\cancel{\text{mol}_{\text{rxn}}} \times \frac{852\text{ kJ}}{1\,\cancel{\text{mol}_{\text{rxn}}}}"
           r" = <<q1>>\text{ kJ} \approx <<q>>\text{ kJ released}$$", q1="%.1f" % T02["q"], q=("%.0f" % T02["q"])),
     ])

T03 = dict(dH=178.0, dS=161.0, T=298.0)
T03["TdS"] = T03["T"] * T03["dS"] / 1000
T03["dG"] = T03["dH"] - T03["TdS"]
assert T03["dG"] > 0
item(id="t03", s="TH",
     stem=r"CaCO_3(s) → CaO(s) + CO_2(g) &nbsp;&nbsp; $\Delta H^{\circ}_{298} = +178" + RXN + r"$ &nbsp;&nbsp; "
          r"$\Delta S^{\circ}_{298} = +161\text{ J/(K}\cdot\text{mol}_{\text{rxn}}\text{)}$<br>"
          "Is the reaction thermodynamically favorable at 298 K, and why?",
     eimg="t03x", ealt="Bars at 298 K: ΔH° = +178 kJ, TΔS° = 48 kJ, and ΔG° = ΔH° − TΔS° = +130 kJ, above zero.",
     choices=[
         C(r"No, because $\Delta H^{\circ}$ is greater than $T\Delta S^{\circ}$, so $\Delta G^{\circ} > 0$.", True),
         C(r"Yes, because $\Delta S^{\circ}$ is positive: the products are more spread out.", False,
           r"A positive $\Delta S^{\circ}$ helps, but compare the sizes: $T\Delta S^{\circ} = (298\text{ K})(0.161\text{ kJ/K})"
           r" \approx 48\text{ kJ}$, while $\Delta H^{\circ} = +178\text{ kJ}$. Find the sign of $\Delta G^{\circ} = \Delta H^{\circ} - T\Delta S^{\circ}$."),
         C(r"No, because $\Delta S^{\circ}$ is positive, and a positive $\Delta S^{\circ}$ works against favorability.", False,
           r"The conclusion is right but the reason is not: a positive $\Delta S^{\circ}$ makes $-T\Delta S^{\circ}$ negative, "
           r"which helps favorability. What works against it here is $\Delta H^{\circ} = +178\text{ kJ}$. Compare it with "
           r"$T\Delta S^{\circ} \approx 48\text{ kJ}$."),
         C(r"Yes, because $\Delta H^{\circ}$ and $\Delta S^{\circ}$ are both positive.", False,
           r"Only a negative $\Delta H^{\circ}$ favours a reaction, and this $\Delta H^{\circ}$ is positive. Calculate "
           r"$\Delta G^{\circ} = \Delta H^{\circ} - T\Delta S^{\circ}$ with $\Delta S^{\circ}$ in kJ."),
     ],
     explain=[
         r"First put $\Delta S^{\circ}$ in kJ, so its units match $\Delta H^{\circ}$:"
         r"$$161\,\frac{\cancel{\text{J}}}{\text{K}\cdot\text{mol}_{\text{rxn}}} \times \frac{1\text{ kJ}}{1000\,\cancel{\text{J}}}"
         r" = 0.161\,\frac{\text{kJ}}{\text{K}\cdot\text{mol}_{\text{rxn}}}$$",
         L(r"$$T\Delta S^{\circ} = (298\,\cancel{\text{K}})\left(0.161\,\frac{\text{kJ}}{\cancel{\text{K}}\cdot\text{mol}_{\text{rxn}}}\right)"
           r" = <<tds>>" + KJ_PER + r"$$"
           r"$$\Delta G^{\circ} = \Delta H^{\circ} - T\Delta S^{\circ} = 178 - <<tds>> = +<<dg>>" + KJ_PER + r"$$",
           tds="%.0f" % T03["TdS"], dg="%.0f" % T03["dG"]),
         r"$\Delta G^{\circ} > 0$, so the reaction is not thermodynamically favorable at 298 K. (It becomes favorable only at a "
         r"high temperature, where $T\Delta S^{\circ}$ outweighs $\Delta H^{\circ}$: limestone is decomposed in a kiln.)",
     ])

item(id="t04", s="TH",
     stem=r"N_2O_4(g) → 2 NO_2(g) &nbsp;&nbsp; At 298 K, $\Delta H^{\circ} = +57" + RXN + r"$ and "
          r"$\Delta S^{\circ} = +176\text{ J/(K}\cdot\text{mol}_{\text{rxn}}\text{)}$.<br>"
          "Which energy diagram fits this reaction?",
     grid=True,
     choices=[
         C("Products higher than reactants by 57 kJ", True, "", img="t04a",
           alt="Energy diagram: 2 NO2 ends 57 kJ above N2O4."),
         C("Products lower than reactants by 57 kJ", False,
           r"A positive $\Delta H^{\circ}$ means the products have more energy than the reactants: the reaction is endothermic.",
           img="t04b", alt="Energy diagram: 2 NO2 ends 57 kJ below N2O4."),
         C("Products higher than reactants by 176 kJ", False,
           r"176 is $\Delta S^{\circ}$ in $\text{J/(K}\cdot\text{mol}_{\text{rxn}}\text{)}$, an entropy change. The energy gap "
           r"in the diagram is $\Delta H^{\circ}$.",
           img="t04c", alt="Energy diagram: 2 NO2 ends 176 kJ above N2O4."),
         C("Products lower than reactants by 176 kJ", False,
           r"The energy gap in the diagram is $\Delta H^{\circ}$, not $\Delta S^{\circ}$, and the sign of $\Delta H^{\circ}$ "
           r"tells you whether the products end higher or lower.",
           img="t04d", alt="Energy diagram: 2 NO2 ends 176 kJ below N2O4."),
     ],
     explain=r"An energy diagram shows enthalpy: the gap between reactants and products is $\Delta H^{\circ}$. "
             r"$\Delta H^{\circ} = +57" + RXN + r"$, so the products, 2 NO_2, end 57 kJ above N_2O_4 (endothermic: breaking the "
             r"N–N bond takes energy). $\Delta S^{\circ}$ is not an energy and does not appear on the diagram.")

# t05: the teacher's request (Dec 2026): more scaffolding, as this was taught less this year. The question carries three
# steps to think through; the cooling curve names the state on each sloping segment; the explanation follows the steps
# and has a particle picture of freezing.
item(id="t05", s="TH",
     stem="At 1.0 atm a sample of steam is cooled at a steady rate until it is ice at −20 °C. The cooling curve is shown, "
          r"with the state of the water on each sloping part. Which of the following gives the signs of $\Delta H$ and "
          r"$\Delta S$ for the process at segment X?",
     steps=[
         "What happens at X? Read the state of the water just before X and just after it.",
         r"Sign of $\Delta H$: during X, does the water absorb heat ($\Delta H > 0$) or release it ($\Delta H < 0$)?",
         r"Sign of $\Delta S$: does X give the molecules more arrangements ($\Delta S > 0$) or fewer ($\Delta S < 0$)?",
     ],
     img="t05", alt="Temperature against time while heat is removed: steam cools to 100 °C, the line stays flat, liquid water "
                    "cools from 100 °C to 0 °C, the line stays flat at the segment labelled X, then ice cools to −20 °C.",
     eimg="t05x", ealt="Freezing at the particle level: liquid water molecules tumbling past each other, an arrow labelled "
                       "heat released, then the same molecules locked in a regular crystal of ice.",
     choices=[
         C(r"$\Delta H$ positive, $\Delta S$ positive", False,
           r"Check step 2 first. Heat is removed during the whole curve, so during X the water releases heat: what sign "
           r"does that give $\Delta H$? Then do step 3."),
         C(r"$\Delta H$ positive, $\Delta S$ negative", False,
           r"Your sign for $\Delta S$ is right. Step 2: the water releases heat during X (the heat is being removed), so "
           r"what sign does $\Delta H$ have?"),
         C(r"$\Delta H$ negative, $\Delta S$ negative", True),
         C(r"$\Delta H$ negative, $\Delta S$ positive", False,
           r"Your sign for $\Delta H$ is right. Step 3: X turns liquid water into ice. Which has more arrangements: "
           r"molecules that move past each other, or molecules locked in a crystal?"),
     ],
     fixed=True,
     explain=[
         "Step 1: X is the flat part at 0 °C, between liquid water and ice: the water is freezing. The temperature stays at "
         "0 °C while heat leaves because the heat comes from the molecules settling into the crystal, not from slowing down.",
         r"Step 2: freezing releases heat to the surroundings (it is the reverse of melting), so $\Delta H < 0$: exothermic.",
         r"Step 3: in the liquid the molecules move past each other in many arrangements; in ice they are locked in place in "
         r"a crystal. Fewer possible arrangements means $\Delta S < 0$.",
     ])

item(id="t06", s="TH",
     stem=r"NH_4NO_3(s) → NH_4^{+}(aq) + NO_3^{-}(aq) &nbsp;&nbsp; $\Delta H^{\circ} = +25.7" + RXN + "$<br>"
          "Dissolving ammonium nitrate in water, as in an instant cold pack, is endothermic and is thermodynamically "
          r"favorable at 25 °C. What can be inferred about $\Delta S^{\circ}$ for the process?",
     img="t06", alt="A beaker of water with ammonium nitrate dissolving in it; the thermometer has dropped from 25 °C to 10 °C.",
     choices=[
         C(r"It must be positive, since $\Delta G^{\circ}$ is negative and $\Delta H^{\circ}$ is positive.", True),
         C("It must be negative, since the solution becomes colder.", False,
           r"The temperature drop shows that $\Delta H^{\circ}$ is positive. Entropy is a separate question: use "
           r"$\Delta G^{\circ} = \Delta H^{\circ} - T\Delta S^{\circ}$ with $\Delta G^{\circ} < 0$."),
         C("It must be positive, since the process is not thermodynamically favorable.", False,
           r"The process is favorable, so $\Delta G^{\circ}$ is negative. Use that sign in $\Delta G^{\circ} = \Delta H^{\circ} - T\Delta S^{\circ}$."),
         C(r"It must be negative, since $\Delta G^{\circ}$ and $\Delta H^{\circ}$ are both negative.", False,
           r"$\Delta H^{\circ}$ is positive here (the pack gets cold). Check the sign of each quantity again."),
     ],
     explain=[
         r"Favorable means $\Delta G^{\circ} < 0$. Put in the signs you know:",
         r"$$\Delta G^{\circ} = \Delta H^{\circ} - T\Delta S^{\circ}$$ $$(-) = (+) - T\Delta S^{\circ}$$",
         r"The only way to get a negative $\Delta G^{\circ}$ from a positive $\Delta H^{\circ}$ is for $T\Delta S^{\circ}$ to be "
         r"positive and larger than $\Delta H^{\circ}$. $T$ is always positive, so $\Delta S^{\circ} > 0$: the ions spread "
         r"through the water.",
     ])

# ---------------------------------------------------------------- stoichiometry, solutions, reactions

S01 = dict(v1=(4, 4), v2=(4, 2))
item(id="s01", s="ST",
     stem="Equal volumes of solutions in two vessels are shown (water molecules are not drawn). If the solution in vessel 1 "
          "is KNO_3(aq), the solution in vessel 2 could be an aqueous solution of",
     img="s01", alt="Vessel 1: 4 positive ions and 4 negative ions. Vessel 2: 4 positive ions and 2 negative ions.",
     choices=[
         C("K_2SO_4 with the same molarity as the KNO_3", False,
           "K_2SO_4 at the same molarity would give two K^{+} for every one K^{+} from KNO_3. Count the positive ions in each vessel."),
         C("K_2SO_4 with half the molarity of the KNO_3", True),
         C("MgCl_2 with half the molarity of the KNO_3", False,
           "MgCl_2 gives 1 positive ion for every 2 negative ions. Count the ratio of positive to negative ions in vessel 2."),
         C("KNO_3 with the same molarity as vessel 1", False,
           "KNO_3 gives equal numbers of positive and negative ions. Vessel 2 has a different ratio."),
     ],
     explain="Vessel 2 has 2 positive ions for every negative ion, the ratio of K_2SO_4 → 2 K^{+} + SO_4^{2-}. Its 2 SO_4^{2-} "
             "ions mean 2 formula units of K_2SO_4, while vessel 1 has 4 formula units of KNO_3 in the same volume: half the molarity.")

S02 = dict(N2=3, H2=6)
used_H2 = S02["H2"]
used_N2 = used_H2 // 3
S02.update(NH3=2 * used_N2, N2left=S02["N2"] - used_N2)
assert S02["NH3"] == 4 and S02["N2left"] == 1
item(id="s02", s="ST",
     stem="N_2(g) + 3 H_2(g) → 2 NH_3(g)<br>"
          "A mixture of N_2(g) and H_2(g) is placed in a container, as shown. A reaction occurs, forming NH_3(g). Which of the "
          "following best represents the contents of the container after the reaction has gone as far as possible?",
     img="s02", alt="The container before the reaction: 3 N2 molecules and 6 H2 molecules. N is a dark circle, H a small white circle.",
     grid=True,
     choices=[
         C("4 NH_3 molecules and 1 N_2 molecule", True, "", img="s02a", alt="4 NH3 molecules and 1 N2 molecule."),
         C("6 NH_3 molecules", False,
           "Six NH_3 molecules contain 18 H atoms. Count the H atoms in the box before the reaction.",
           img="s02b", alt="6 NH3 molecules."),
         C("2 NH_3, 2 N_2 and 3 H_2 molecules", False,
           "The reaction keeps going until one reactant runs out. Is there anything left in this box that could still react?",
           img="s02c", alt="2 NH3 molecules, 2 N2 molecules and 3 H2 molecules."),
         C("4 NH_3 molecules and 2 N_2 molecules", False,
           "Count the N atoms: the box started with 6. The box after the reaction must have the same number.",
           img="s02d", alt="4 NH3 molecules and 2 N2 molecules."),
     ],
     explain=[
         r"$$6\,\cancel{\mathrm{H}_2} \times \frac{1\,\mathrm{N}_2}{3\,\cancel{\mathrm{H}_2}} = 2\,\mathrm{N}_2\text{ needed}$$"
         r"$$6\,\cancel{\mathrm{H}_2} \times \frac{2\,\mathrm{NH}_3}{3\,\cancel{\mathrm{H}_2}} = 4\,\mathrm{NH}_3$$",
         r"The box has 3 N_2, more than the 2 needed, so H_2 runs out first and $3 - 2 = 1$ N_2 is left over. Check the "
         r"atoms: 6 N and 12 H before, $4 \times 1 + 2 = 6$ N and $4 \times 3 = 12$ H after.",
     ])

# s06 (gravimetric analysis) replaced the earlier s03 at the teacher's request (Dec 2026); worked by dimensional
# analysis with the units cancelling.
S06 = dict(sample=0.500, pct=60.0, M_NaCl=58.44, M_AgCl=143.32, M_AgNO3=169.87, M_Cl=35.45, M_Na=22.99)
S06["mNaCl"] = S06["sample"] * S06["pct"] / 100
S06["mAgCl"] = round(S06["mNaCl"] / S06["M_NaCl"] * S06["M_AgCl"], 3)     # what the balance shows, 3 decimals
S06["n"] = S06["mAgCl"] / S06["M_AgCl"]
S06["mNaCl_back"] = S06["n"] * S06["M_NaCl"]
S06["key"] = 100 * S06["mNaCl_back"] / S06["sample"]
S06["cl"] = 100 * S06["n"] * S06["M_Cl"] / S06["sample"]                # percent chlorine, not NaCl
S06["over_ppt"] = 100 * S06["mNaCl_back"] / S06["mAgCl"]                # divided by the precipitate
S06["agno3"] = 100 * S06["mAgCl"] / S06["M_AgNO3"] * S06["M_NaCl"] / S06["sample"]   # molar mass of the reagent
assert S06["mAgCl"] == 0.736 and fmt(S06["key"], 3) == "60.0"
assert len({fmt(S06[k], 3) for k in ("key", "cl", "over_ppt", "agno3")}) == 4
item(id="s06", s="ST",
     stem="Ag^{+}(aq) + Cl^{-}(aq) → AgCl(s)<br>"
          "A 0.500 g sample of a mixture of NaCl(s) and KNO_3(s) is dissolved in water. Excess AgNO_3(aq) is added, and all "
          "of the chloride ion precipitates as AgCl(s), which is filtered, dried and found to have a mass of 0.736 g. "
          "What is the mass percent of NaCl in the mixture? (Molar masses: NaCl 58.44 g/mol, AgNO_3 169.87 g/mol, "
          "AgCl 143.32 g/mol)",
     img="s06", alt="Three steps: a beaker holding the 0.500 g sample dissolved in water; excess AgNO3 solution poured in and a "
                    "white solid, AgCl, forming; the solid dried on filter paper on a balance that reads 0.736 g.",
     choices=[
         C(fmt(S06["key"], 3) + "%", True),
         C(fmt(S06["cl"], 3) + "%", False,
           "That is the mass percent of chlorine (Cl) in the sample, not of NaCl. The moles of AgCl equal the moles of NaCl: "
           "turn those moles into grams of NaCl with 58.44 g/mol."),
         C(fmt(S06["over_ppt"], 3) + "%", False,
           "Your grams of NaCl are right, but a mass percent compares the NaCl with the whole sample that was weighed "
           "(0.500 g), not with the precipitate."),
         C(fmt(S06["agno3"], 3) + "%", False,
           "AgNO_3 is the reagent that was added in excess; the solid that was weighed is AgCl. Use the molar mass of AgCl "
           "to turn the 0.736 g into moles."),
     ],
     explain=[
         "Every Cl^{-} from the NaCl ends up in one AgCl (KNO_3 forms no solid), so the moles of AgCl collected equal the "
         "moles of NaCl in the sample:",
         L(r"$$0.736\,\cancel{\text{g AgCl}} \times \frac{1\text{ mol AgCl}}{143.32\,\cancel{\text{g AgCl}}} = <<n>>\text{ mol AgCl}$$"
           r"$$<<n>>\,\cancel{\text{mol AgCl}} \times \frac{1\text{ mol NaCl}}{1\,\cancel{\text{mol AgCl}}} = <<n>>\text{ mol NaCl}$$"
           r"$$<<n>>\,\cancel{\text{mol NaCl}} \times \frac{58.44\text{ g NaCl}}{1\,\cancel{\text{mol NaCl}}} = <<m>>\text{ g NaCl}$$",
           n=fmt(S06["n"], 4), m=fmt(S06["mNaCl_back"], 4)),
         L(r"$$\text{mass percent NaCl} = \frac{<<m>>\,\cancel{\text{g}}\text{ NaCl}}{0.500\,\cancel{\text{g}}\text{ sample}}"
           r" \times 100\% = <<p>>\%$$", m=fmt(S06["mNaCl_back"], 4), p=fmt(S06["key"], 3)),
     ])

item(id="s04", s="ST",
     stem="A strip of zinc metal is placed in a blue solution of CuSO_4(aq). The blue colour fades and reddish copper metal "
          "forms on the zinc. Which of the following is the balanced net ionic equation for the reaction?",
     img="s04", alt="A zinc strip standing in a beaker of blue copper(II) sulfate solution, with reddish copper forming on the strip.",
     choices=[
         C("Zn(s) + Cu^{2+}(aq) → Zn^{2+}(aq) + Cu(s)", True),
         C("Zn(s) + CuSO_4(aq) → ZnSO_4(aq) + Cu(s)", False,
           "That is the molecular equation. CuSO_4 and ZnSO_4 are dissolved, so they are written as ions, and ions that do "
           "not change are left out."),
         C("Zn(s) + Cu^{2+}(aq) + SO_4^{2-}(aq) → Zn^{2+}(aq) + SO_4^{2-}(aq) + Cu(s)", False,
           "This is the complete ionic equation. SO_4^{2-} appears unchanged on both sides: it is a spectator ion."),
         C("Zn^{2+}(aq) + Cu(s) → Zn(s) + Cu^{2+}(aq)", False,
           "This runs the wrong way: you start with zinc metal and Cu^{2+} ions, and copper metal forms."),
     ],
     explain="CuSO_4(aq) is Cu^{2+} and SO_4^{2-} ions. Zinc atoms give 2 electrons each to Cu^{2+} ions: Zn becomes Zn^{2+} "
             "and Cu^{2+} becomes copper metal (the blue colour, from Cu^{2+}, fades). SO_4^{2-} is a spectator and is left out. "
             "Atoms (1 Zn, 1 Cu) and charge (+2 on each side) balance.")

S05 = dict(mC=4.8, mH=1.0, mN=2.8, MC=12.01, MH=1.008, MN=14.01)
nC, nH, nN = S05["mC"] / S05["MC"], S05["mH"] / S05["MH"], S05["mN"] / S05["MN"]
small = min(nC, nH, nN)
S05["ratio"] = (round(nC / small), round(nH / small), round(nN / small))
assert S05["ratio"] == (2, 5, 1)
item(id="s05", s="ST",
     stem="An 8.6 g sample of a compound contains 4.8 g of C, 1.0 g of H and 2.8 g of N. Which of the following is the "
          "empirical formula of the compound?",
     eimg="s05x", ealt="Bars of moles: C 0.40 mol, H 0.99 mol, N 0.20 mol; divided by 0.20 they give 2, 5 and 1.",
     choices=[
         C("C_2H_5N", True),
         C("C_4H_{10}N_2", False,
           "That formula has the right ratio, but an empirical formula is the smallest whole-number ratio. Can its subscripts be divided?"),
         C("C_4H_{10}N", False,
           "Nitrogen in a compound is counted as N atoms (14.01 g/mol), not as N_2 molecules (28.02 g/mol)."),
         C("C_5HN_3", False,
           "Subscripts are ratios of moles, not of masses. Convert each mass to moles first."),
     ],
     explain=[
         L(r"$$4.8\,\cancel{\text{g C}} \times \frac{1\text{ mol C}}{12.01\,\cancel{\text{g C}}} = <<c>>\text{ mol C}$$"
           r"$$1.0\,\cancel{\text{g H}} \times \frac{1\text{ mol H}}{1.008\,\cancel{\text{g H}}} = <<h>>\text{ mol H}$$"
           r"$$2.8\,\cancel{\text{g N}} \times \frac{1\text{ mol N}}{14.01\,\cancel{\text{g N}}} = <<n>>\text{ mol N}$$",
           c="%.2f" % nC, h="%.2f" % nH, n="%.2f" % nN),
         L(r"Divide each by the smallest, <<n>> mol: $$\frac{<<c>>}{<<n>>} = <<rc>> \qquad \frac{<<h>>}{<<n>>} = <<rh>>"
           r" \qquad \frac{<<n>>}{<<n>>} = 1.0$$ so the ratio is 2 : 5 : 1 and the empirical formula is C_2H_5N.",
           c="%.2f" % nC, h="%.2f" % nH, n="%.2f" % nN, rc="%.1f" % (nC / small), rh="%.1f" % (nH / small)),
     ])


# Every run, the first included, gets its own random order in the player (makeOrder in src/player.js): no two
# neighbours share a strand, and items drawn from the same figure or system (APART) are at least MIN_GAP apart.
# ITEMS above is grouped by topic; that is the numbering of the teacher copy and the answer key.
APART = [["e15", "t04"], ["a05", "a06"]]
MIN_GAP = 10

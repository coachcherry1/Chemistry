-- turns the <br> used inside the markdown tables into a real line break in Word
function RawInline(el)
  if el.format:match("html") and el.text:match("^<br%s*/?>$") then
    return pandoc.LineBreak()
  end
end

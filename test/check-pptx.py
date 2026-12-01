from zipfile import ZipFile
from pathlib import Path
p=Path('test/fixed-test.pptx')
with ZipFile(p) as z:
    s=z.read('ppt/slides/slide1.xml').decode()
    assert '编辑后的标题' in s and '编辑后的要点' in s and '<a:t>' in s
print('PASS: PPTX ZIP and editable slide text elements')

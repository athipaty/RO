"use strict";
/* made by tools/export-worldart.js: the order of the pictures in img/world.webp, each region's gates (side and place along
   its edge, 0 to 1) and the bends of its road from gate to gate */
const WA_IDS=["town","capital","heights","ridge","frost","glacier","peaks","meadow","woods","jungle","fen","farms","dunes","crypt","coast","caldera","downs","ruins","steppe","dusk","bramble","amber","mist","thornmere","crags","glen","marsh","orchard","canyon","barrens","quarry","moor","starfall"];
const WA_SHEET=[832,810,5];
const WA_LAND={
town:{"gates":{"meadow":["east",1,0.431],"capital":["west",0,0.431],"heights":["north",0.427,0],"farms":["south",0.427,1]},"roads":{"meadow>capital":[[0.698,0.431],[0.427,0.236],[0.281,0.236],[0.219,0.375]],"meadow>heights":[[0.698,0.431],[0.448,0.208]],"meadow>farms":[[0.531,0.458],[0.448,0.569]],"capital>heights":[[0.177,0.431]],"capital>farms":[[0.323,0.486]],"heights>farms":[[0.427,0.208],[0.552,0.375],[0.448,0.569]]}},
capital:{"gates":{"town":["east",1,0.512],"downs":["west",0,0.512],"orchard":["south",0.509,1]},"roads":{"town>downs":[],"town>orchard":[[0.83,0.583],[0.759,0.75],[0.67,0.75]],"downs>orchard":[[0.223,0.512]]}},
heights:{"gates":{"mist":["west",0,0.689],"bramble":["east",1,0.67],"town":["south",0.313,1],"ridge":["north",0.535,0]},"roads":{"mist>bramble":[],"mist>town":[[0.271,0.689]],"mist>ridge":[[0.493,0.689]],"bramble>town":[[0.368,0.67]],"bramble>ridge":[[0.549,0.651]],"town>ridge":[[0.313,0.745],[0.521,0.651]]}},
ridge:{"gates":{"frost":["west",0,0.5],"crags":["east",1,0.409],"heights":["south",0.264,1]},"roads":{"frost>crags":[],"frost>heights":[[0.25,0.5]],"crags>heights":[[0.304,0.464]]}},
frost:{"gates":{"ridge":["east",1,0.481],"glacier":["north",0.448,0]},"roads":{"ridge>glacier":[[0.5,0.406],[0.461,0.349]]}},
glacier:{"gates":{"peaks":["east",1,0.609],"frost":["south",0.669,1]},"roads":{"peaks>frost":[[0.695,0.573]]}},
peaks:{"gates":{"glacier":["west",0,0.645]},"roads":{}},
meadow:{"gates":{"town":["west",0,0.284],"woods":["east",1,0.352],"amber":["south",0.383,1],"bramble":["north",0.367,0]},"roads":{"town>woods":[],"town>amber":[[0.367,0.33]],"town>bramble":[[0.32,0.284]],"woods>amber":[[0.414,0.33]],"woods>bramble":[[0.43,0.33]],"amber>bramble":[]}},
woods:{"gates":{"meadow":["west",0,0.336],"jungle":["south",0.474,1],"glen":["north",0.708,0]},"roads":{"meadow>jungle":[[0.188,0.264],[0.422,0.264],[0.461,0.318]],"meadow>glen":[[0.188,0.264],[0.474,0.264],[0.669,0.336]],"jungle>glen":[[0.474,0.373],[0.695,0.3]]}},
jungle:{"gates":{"fen":["east",1,0.282],"barrens":["south",0.576,1],"woods":["north",0.627,0]},"roads":{"fen>barrens":[[0.589,0.318]],"fen>woods":[[0.665,0.282]],"barrens>woods":[[0.576,0.3]]}},
fen:{"gates":{"jungle":["west",0,0.282],"moor":["north",0.411,0]},"roads":{"jungle>moor":[[0.386,0.245]]}},
farms:{"gates":{"orchard":["west",0,0.274],"amber":["east",1,0.16],"dunes":["south",0.552,1],"town":["north",0.539,0]},"roads":{"orchard>amber":[],"orchard>dunes":[[0.526,0.236]],"orchard>town":[[0.5,0.217]],"amber>dunes":[[0.565,0.236]],"amber>town":[[0.578,0.198]],"dunes>town":[]}},
dunes:{"gates":{"canyon":["west",0,0.682],"crypt":["east",1,0.555],"farms":["north",0.64,0]},"roads":{"canyon>crypt":[[0.835,0.627]],"canyon>farms":[[0.591,0.627],[0.628,0.573]],"crypt>farms":[[0.652,0.573]]}},
crypt:{"gates":{"dunes":["west",0,0.613],"barrens":["east",1,0.689],"coast":["south",0.493,1]},"roads":{"dunes>barrens":[],"dunes>coast":[[0.438,0.651],[0.479,0.708]],"barrens>coast":[[0.549,0.651],[0.507,0.708]]}},
coast:{"gates":{"caldera":["east",1,0.445],"crypt":["north",0.543,0]},"roads":{"caldera>crypt":[[0.567,0.427]]}},
caldera:{"gates":{"coast":["west",0,0.664],"starfall":["east",1,0.755]},"roads":{"coast>starfall":[[0.386,0.755]]}},
downs:{"gates":{"ruins":["west",0,0.481],"capital":["east",1,0.557],"marsh":["south",0.487,1],"thornmere":["north",0.708,0]},"roads":{"ruins>capital":[[0.305,0.481],[0.448,0.557]],"ruins>marsh":[[0.422,0.538],[0.474,0.613]],"ruins>thornmere":[[0.682,0.557]],"capital>marsh":[[0.526,0.557]],"capital>thornmere":[[0.721,0.538]],"marsh>thornmere":[[0.487,0.613],[0.695,0.538]]}},
ruins:{"gates":{"downs":["east",1,0.387],"steppe":["south",0.747,1]},"roads":{"downs>steppe":[[0.812,0.387],[0.76,0.462]]}},
steppe:{"gates":{"dusk":["west",0,0.355],"ruins":["north",0.373,0]},"roads":{"dusk>ruins":[[0.348,0.391]]}},
dusk:{"gates":{"steppe":["east",1,0.336]},"roads":{}},
bramble:{"gates":{"heights":["west",0,0.387],"glen":["east",1,0.33],"meadow":["south",0.628,1],"crags":["north",0.655,0]},"roads":{"heights>glen":[],"heights>meadow":[[0.601,0.387]],"heights>crags":[[0.588,0.387],[0.642,0.311]],"glen>meadow":[[0.777,0.311],[0.642,0.387]],"glen>crags":[[0.682,0.311]],"meadow>crags":[]}},
amber:{"gates":{"farms":["west",0,0.519],"meadow":["north",0.344,0]},"roads":{"farms>meadow":[[0.331,0.5]]}},
mist:{"gates":{"thornmere":["west",0,0.482],"heights":["east",1,0.573]},"roads":{"thornmere>heights":[[0.655,0.5]]}},
thornmere:{"gates":{"mist":["east",1,0.191],"downs":["south",0.695,1]},"roads":{"mist>downs":[[0.799,0.191],[0.708,0.264]]}},
crags:{"gates":{"ridge":["west",0,0.462],"bramble":["south",0.628,1]},"roads":{"ridge>bramble":[[0.574,0.481],[0.615,0.538]]}},
glen:{"gates":{"bramble":["west",0,0.464],"woods":["south",0.291,1]},"roads":{"bramble>woods":[[0.277,0.536]]}},
marsh:{"gates":{"orchard":["east",1,0.594],"downs":["north",0.565,0]},"roads":{"orchard>downs":[[0.604,0.594]]}},
orchard:{"gates":{"marsh":["west",0,0.557],"farms":["east",1,0.575],"canyon":["south",0.736,1],"capital":["north",0.439,0]},"roads":{"marsh>farms":[[0.534,0.481]],"marsh>canyon":[[0.331,0.481],[0.628,0.5],[0.723,0.594]],"marsh>capital":[[0.399,0.481]],"farms>canyon":[[0.75,0.575]],"farms>capital":[[0.493,0.5],[0.453,0.443]],"canyon>capital":[[0.736,0.613],[0.534,0.538],[0.453,0.443]]}},
canyon:{"gates":{"quarry":["west",0,0.482],"dunes":["east",1,0.591],"orchard":["north",0.386,0]},"roads":{"quarry>dunes":[[0.867,0.518]],"quarry>orchard":[[0.361,0.482]],"dunes>orchard":[[0.449,0.536],[0.399,0.464]]}},
barrens:{"gates":{"crypt":["west",0,0.318],"jungle":["north",0.31,0]},"roads":{"crypt>jungle":[[0.285,0.3]]}},
quarry:{"gates":{"canyon":["east",1,0.245]},"roads":{}},
moor:{"gates":{"fen":["south",0.357,1]},"roads":{}},
starfall:{"gates":{"caldera":["west",0,0.355]},"roads":{}}};

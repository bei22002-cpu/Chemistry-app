/* ---------- reference tables. Each table names its source. ---------- */
const RS={ostx:['OpenStax Chemistry 2e, Appendix J','https://openstax.org/books/chemistry-2e/pages/j-solubility-products'],osorg:['OpenStax Organic Chemistry','https://openstax.org/books/organic-chemistry/pages/13-4-chemical-shifts-in-1h-nmr-spectroscopy'],ospka:['OpenStax Organic Chemistry, Appendix B','https://openstax.org/books/organic-chemistry/pages/b-acidity-constants-for-some-organic-compounds'],wpE:['Wikipedia electrode potential data page','https://en.wikipedia.org/wiki/Standard_electrode_potential_(data_page)'],wpI:['Wikipedia pH indicator table','https://en.wikipedia.org/wiki/PH_indicator'],ir:['Reusch Virtual Textbook, IR table','https://organicchemistrydata.org/reusch/virtualtext/spectroscopy/infrared-spectroscopy/'],uv:['Reusch Virtual Textbook, UV-Vis','https://organicchemistrydata.org/reusch/virtualtext/spectroscopy/uv-vis-spectroscopy/'],uv2:['Reusch Virtual Textbook, Woodward-Fieser rules','https://organicchemistrydata.org/reusch/virtualtext/spectroscopy/uv-vis-additional-info/'],ms:['Reusch Virtual Textbook (Michigan State), mass spectrometry','https://www2.chemistry.msu.edu/faculty/reusch/virtTxtJml/Spectrpy/MassSpec/mspec.htm'],uw:['University of Windsor NMR table','https://uwindsor.ca/people/jgreen/sites/uwindsor.ca.people.jgreen/files/nmrtable-2015.pdf'],osu:['Oregon State University 13C table','https://sites.science.oregonstate.edu/~gablek/CH362/bare_CarbonChemicalShift.htm'],pur:['LibreTexts (Purdue Chem 262)','https://chem.libretexts.org/Courses/Purdue/Purdue%3A_Chem_26200%3A_Organic_Chemistry_II_(Wenthold)/Chapter_12._Nuclear_Magnetic_Resonance/12.09%3A_C-13_NMR/12.09.2%3A_Typical_C-13_shifts'],hw:['Heriot-Watt University 13C handout','https://www.che.hw.ac.uk/teaching/cheak2/Labapp3/files/13C-NMR-Handout.pdf'],sig:['Sigma-Aldrich impurity chart','https://www.sigmaaldrich.com/US/en/technical-documents/technical-article/analytical-chemistry/nuclear-magnetic-resonance/1h-nmr-and-13c-nmr-chemical-shifts-of-impurities-chart'],abd:['University of Aberdeen spectroscopy tables','https://homepages.abdn.ac.uk/m.jaspars/pages/OSA/Tables.pdf'],nih:['NIH chemical segregation table','https://ors.od.nih.gov/sr/dohs/Documents/chemical-segregation-table.pdf'],osha:['OSHA pictogram card','https://www.osha.gov/sites/default/files/publications/OSHA3491QuickCardPictogram.pdf'],umn:['University of Minnesota','https://hsrm.umn.edu/research-safety/lab-research-safety/chemical-hygiene-plan/9-emergency-procedures/93-emergency-1'],cor:['Cornell EHS','https://ehs.cornell.edu/book/export/html/1410'],ksu:['Kansas State University HF page','https://www.k-state.edu/safety/programs/lab/labsafety/topics/specifichazards/hydrofluoricAcid.html'],roc:['University of Rochester HF guideline','https://www.safety.rochester.edu/labsafety/guidelines/hydrofluoricsafety.html'],stf:['Stanford EHS HF page','https://ehs.stanford.edu/reference/information-hydrofluoric-acid'],ksp:['Kansas State University spill response','https://www.k-state.edu/safety/programs/lab/labsafety/emergency/spillResponse.html'],row:['Rowan University spill response','https://sites.rowan.edu/facilities/_docs/chemical-spill-response-8.26.26.pdf'],stb:['Stony Brook University','https://www.stonybrook.edu/commcms/__moved-3/environmental-health-and-safety/programs/laboratory-safety/chemical-safety/chemical-spills'],ndsu:['North Dakota State University spill guidance','https://www.ndsu.edu/sites/default/files/documents/Chemical%20Spill%20Guidance%202026.pdf'],ucla:['UCLA EHS','https://ehs.ucla.edu/index.php/emergency-procedures-for-labs/chemical-spill'],glv:['University of Arizona PPE guide','https://research.arizona.edu/sites/default/files/cs-ppe_selection_guide.pdf'],ucsd:['UC San Diego glove guide','https://blink.ucsd.edu/safety/occupational/PPE/gloves/'],unl:['University of Nebraska glove table','https://ehs.unl.edu/lab-safety-compliance-survey-companion-guide/personal-protective-equipment-ppe01-03/ppe01-hand/'],war:['University of Warwick glove guide','https://warwick.ac.uk/services/healthsafetywellbeing/guidance/labs_workshops_stores/gloves_guide_warwick.pdf'],lt:['LibreTexts table E1, from the CRC Handbook','https://chem.libretexts.org/Ancillary_Materials/Reference/Reference_Tables/Equilibrium_Constants/E1:_Acid_Dissociation_Constants_at_25C']};
/* formula|Ksp */
const KSP=`Al(OH)3|2e-32
BaCO3|1.6e-9
BaC2O4·2H2O|1.1e-7
BaSO4|2.3e-8
BaCrO4|8.5e-11
BaF2|2.4e-5
Ba(OH)2·8H2O|5.0e-3
Ba3(PO4)2|6e-39
Ba3(AsO4)2|1.1e-13
BiO(OH)|4e-10
BiOCl|1.8e-31
Bi2S3|1e-97
Cd(OH)2|5.9e-15
CdS|1.0e-28
CdCO3|5.2e-12
Ca(OH)2|1.3e-6
CaCO3|8.7e-9
CaSO4·2H2O|6.1e-5
CaC2O4·H2O|1.96e-9
Ca3(PO4)2|1.3e-32
CaHPO4|7e-7
CaF2|4.0e-11
Cr(OH)3|6.7e-31
Co(OH)2|2.5e-16
CoCO3|1.4e-13
Co(OH)3|2.5e-43
CuCl|1.2e-6
CuBr|6.27e-9
CuI|1.27e-12
CuSCN|1.6e-11
Cu2S|2.5e-48
Cu(OH)2|2.2e-20
CuS|8.5e-45
CuCO3|2.5e-10
Fe(OH)2|1.8e-15
FeCO3|2.1e-11
FeS|3.7e-19
Fe(OH)3|4e-38
Pb(OH)2|1.2e-15
PbF2|4e-8
PbCl2|1.6e-5
PbBr2|4.6e-6
PbI2|1.4e-8
PbCO3|1.5e-15
PbS|7e-29
PbCrO4|2e-16
PbSO4|1.3e-8
Pb3(PO4)2|1e-54
Mg(OH)2|8.9e-12
MgCO3·3H2O|1e-5
MgNH4PO4|3e-13
MgF2|6.4e-9
MgC2O4|7e-7
Mn(OH)2|2e-13
MnCO3|8.8e-11
MnS|2.3e-13
Hg2Cl2|1.1e-18
Hg2Br2|1.3e-22
Hg2I2|4.5e-29
Hg2CO3|9e-15
Hg2SO4|7.4e-7
Hg2S|1.0e-47
Hg2CrO4|2e-9
HgS|1.6e-54
Ni(OH)2|1.6e-16
NiCO3|1.4e-7
K2PtCl6|7.48e-6
KHC4H4O6|3e-4
AgCl|1.6e-10
AgBr|5.0e-13
AgI|1.5e-16
AgSCN|1.0e-12
Ag2S|1.6e-49
Ag2CO3|8.1e-12
Ag2CrO4|9.0e-12
Ag2SO4|1.2e-5
Ag3PO4|1.8e-18
Sr(OH)2·8H2O|3.2e-4
SrCO3|7e-10
SrCrO4|3.6e-5
SrSO4|3.2e-7
SrC2O4·H2O|4e-7
TlCl|1.7e-4
TlSCN|1.6e-4
Tl2S|6e-22
Tl(OH)3|6.3e-46
Sn(OH)2|3e-27
SnS|1e-26
Sn(OH)4|1.0e-57
ZnCO3|2e-10`.split('\n').map(l=>{const p=l.split('|');return[p[0],+p[1]]});
/* half-reaction|n|E0 V */
const E0=`Li⁺ + e⁻ → Li|1|-3.0401
K⁺ + e⁻ → K|1|-2.931
Ba²⁺ + 2e⁻ → Ba|2|-2.912
Ca²⁺ + 2e⁻ → Ca|2|-2.868
Na⁺ + e⁻ → Na|1|-2.71
Mg²⁺ + 2e⁻ → Mg|2|-2.372
Al³⁺ + 3e⁻ → Al|3|-1.662
Ti²⁺ + 2e⁻ → Ti|2|-1.63
Ti³⁺ + 3e⁻ → Ti|3|-1.37
Mn²⁺ + 2e⁻ → Mn|2|-1.185
Cr²⁺ + 2e⁻ → Cr|2|-0.9
Zn²⁺ + 2e⁻ → Zn|2|-0.7618
Cr³⁺ + 3e⁻ → Cr|3|-0.74
Fe²⁺ + 2e⁻ → Fe|2|-0.44
Cd²⁺ + 2e⁻ → Cd|2|-0.4
Co²⁺ + 2e⁻ → Co|2|-0.28
V³⁺ + e⁻ → V²⁺|1|-0.26
Ni²⁺ + 2e⁻ → Ni|2|-0.257
Sn²⁺ + 2e⁻ → Sn|2|-0.13
Pb²⁺ + 2e⁻ → Pb|2|-0.126
2H⁺ + 2e⁻ → H₂|2|0
S₄O₆²⁻ + 2e⁻ → 2S₂O₃²⁻|2|0.08
Cu²⁺ + e⁻ → Cu⁺|1|0.159
SO₄²⁻ + 4H⁺ + 2e⁻ → SO₂ + 2H₂O|2|0.17
AgCl + e⁻ → Ag + Cl⁻|1|0.22233
Hg₂Cl₂ + 2e⁻ → 2Hg(l) + 2Cl⁻|2|0.27
Bi³⁺ + 3e⁻ → Bi|3|0.308
Cu²⁺ + 2e⁻ → Cu|2|0.337
VO²⁺ + 2H⁺ + e⁻ → V³⁺ + H₂O|1|0.337
[Fe(CN)₆]³⁻ + e⁻ → [Fe(CN)₆]⁴⁻|1|0.3704
O₂ + 2H₂O + 4e⁻ → 4OH⁻|4|0.401
Cu⁺ + e⁻ → Cu|1|0.52
I₂(s) + 2e⁻ → 2I⁻|2|0.54
O₂ + 2H⁺ + 2e⁻ → H₂O₂|2|0.695
Fe³⁺ + e⁻ → Fe²⁺|1|0.771
Hg₂²⁺ + 2e⁻ → 2Hg(l)|2|0.7973
Ag⁺ + e⁻ → Ag|1|0.7996
Hg²⁺ + 2e⁻ → Hg(l)|2|0.85
Pd²⁺ + 2e⁻ → Pd|2|0.915
NO₃⁻ + 3H⁺ + 2e⁻ → HNO₂ + H₂O|2|0.94
NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O|3|0.958
Br₂(aq) + 2e⁻ → 2Br⁻|2|1.0873
IO₃⁻ + 5H⁺ + 4e⁻ → HIO + 2H₂O|4|1.13
ClO₃⁻ + 2H⁺ + e⁻ → ClO₂ + H₂O|1|1.175
Pt²⁺ + 2e⁻ → Pt|2|1.188
O₂ + 4H⁺ + 4e⁻ → 2H₂O|4|1.229
Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O|6|1.33
Cl₂ + 2e⁻ → 2Cl⁻|2|1.36
MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O|5|1.51
Au³⁺ + 3e⁻ → Au|3|1.52
Ce⁴⁺ + e⁻ → Ce³⁺|1|1.61
2HClO + 2H⁺ + 2e⁻ → Cl₂ + 2H₂O|2|1.63
MnO₄⁻ + 4H⁺ + 3e⁻ → MnO₂ + 2H₂O|3|1.7
H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O|2|1.78
Au⁺ + e⁻ → Au|1|1.83
S₂O₈²⁻ + 2e⁻ → 2SO₄²⁻|2|2.01
F₂ + 2e⁻ → 2F⁻|2|2.87`.split('\n').map(l=>{const p=l.split('|');return[p[0],+p[1],+p[2]]});
/* lo|hi|vibration|class|strength */
const IR=`2850|3000|C–H stretch, 2 to 3 bands|Alkanes|strong
1350|1470|CH₂ and CH₃ bend|Alkanes|medium
1370|1390|CH₃ bend|Alkanes|medium
720|725|CH₂ rock|Alkanes|weak
3020|3100|=C–H stretch|Alkenes|medium
1630|1680|C=C stretch, weaker if symmetrical|Alkenes|variable
1900|2000|C=C asymmetric stretch|Allenes (cumulated C=C)|strong
880|995|=C–H and =CH₂ bend|Alkenes|strong
780|850|=C–H out-of-plane bend|Alkenes|medium
675|730|=C–H bend, cis RCH=CHR|Alkenes|medium
3290|3310|≡C–H stretch, sharp|Terminal alkynes|strong
2100|2250|C≡C stretch, weaker if symmetrical|Alkynes|variable
600|700|≡C–H bend|Alkynes|strong
3020|3040|Aromatic C–H stretch|Arenes|variable
1490|1610|Ring C=C stretch, near 1600 and 1500|Arenes|medium to weak
690|900|C–H bend and ring puckering|Arenes|strong to medium
3580|3650|O–H stretch, free (sharp)|Alcohols and phenols|variable
3200|3550|O–H stretch, hydrogen-bonded (broad)|Alcohols and phenols|strong
970|1250|C–O stretch|Alcohols and phenols|strong
1330|1430|O–H in-plane bend|Alcohols and phenols|medium
650|770|O–H out-of-plane bend|Alcohols and phenols|variable to weak
3400|3500|N–H stretch, two bands|Primary amines|weak
3300|3400|N–H stretch, one band|Secondary amines|weak
1000|1250|C–N stretch|Amines|medium
1550|1650|NH₂ scissoring|Primary amines|medium to strong
660|900|N–H wag|Amines|variable
2690|2840|C–H stretch, two bands|Aldehydes|medium
1720|1740|C=O stretch|Saturated aldehydes|strong
1710|1720|C=O stretch|Saturated ketones|strong
1685|1695|C=O stretch|Aryl ketones|strong
1670|1680|C=O stretch|α,β-Unsaturated carbonyls|strong
1740|1750|C=O stretch|Cyclopentanones|strong
1775|1785|C=O stretch|Cyclobutanones|strong
1350|1360|α-CH₃ bend|Methyl ketones|strong
1400|1450|α-CH₂ bend|Aldehydes and ketones|strong
2500|3300|O–H stretch, very broad|Carboxylic acids|strong
1705|1720|C=O stretch, hydrogen-bonded|Carboxylic acids|strong
1210|1320|C–O stretch|Carboxylic acids|medium to strong
1395|1440|C–O–H bend|Carboxylic acids|medium
1785|1815|C=O stretch|Acyl halides|strong
1745|1755|C=O stretch, one of two bands|Anhydrides|strong
1815|1825|C=O stretch, one of two bands|Anhydrides|strong
1040|1100|C–O stretch|Anhydrides|strong
1735|1750|C=O stretch|Esters|strong
1000|1300|C–O stretch, two bands|Esters|strong
1630|1695|C=O stretch (amide I)|Amides|strong
1590|1650|N–H bend (amide II)|Primary amides|medium
1500|1560|N–H bend (amide II)|Secondary amides|medium
2240|2260|C≡N stretch, sharp|Nitriles|medium
2100|2270|Stretch|Isocyanates, isothiocyanates, carbodiimides, ketenes|medium`.split('\n').map(l=>{const p=l.split('|');return[+p[0],+p[1],p[2],p[3],p[4],'ir']});
/* lo|hi|type|source */
const H1=`0|0|TMS reference, Si(CH₃)₄|osorg
0.7|1.3|Alkyl CH₃ (primary)|osorg
1.2|1.6|Alkyl CH₂ (secondary)|osorg
1.4|1.8|Alkyl CH (tertiary)|osorg
1.6|2.2|Allylic, C=C–C–H|osorg
2.0|2.4|Methyl ketone, CH₃–C=O|osorg
2.4|2.7|Aromatic methyl, Ar–CH₃|osorg
2.5|3.0|Alkynyl, ≡C–H|osorg
2.5|4.0|Alkyl halide, H–C–X|osorg
2.5|5.0|Alcohol O–H (moves with concentration)|osorg
3.3|4.5|H–C–O in alcohols and ethers|osorg
4.5|6.5|Vinylic, C=C–H|osorg
6.5|8.0|Aryl, Ar–H|osorg
9.7|10.0|Aldehyde, –CHO|osorg
11.0|12.0|Carboxylic acid O–H|osorg
12|14|Carboxylic acid O–H|uw
0.5|5.5|Alcohol O–H|uw
0.5|5.0|Amine N–H|uw
5|8|Amide N–H|uw
2.3|3.3|Alkynyl, ≡C–H|uw
6.0|9.0|Aromatic H, mostly 6.7 to 8.2|uw
4.7|5.3|R₂C=CH₂|uw
7.7|7.7|ArCH=C–C=O|uw
6.9|6.9|β-H of an enone, CH=CH–C=O|uw
6.0|6.0|α-H of an enone, C=CH–C=O|uw`.split('\n').map(l=>{const p=l.split('|');return[+p[0],+p[1],p[2],'',p[3]]});
/* attached group | CH3 | CH2 | CH : typical alpha shift (Windsor) */
const H1A=`Alkyl|0.8|1.2|1.6
C=C|1.6|2.0|2.4
C≡C|1.7|2.2|2.8
Phenyl|2.2|2.6|2.8
Cl|3.0|3.4|4.0
Br|2.7|3.4|4.1
I|2.2|3.1|4.2
OH|3.2|3.4|3.8
OR|3.2|3.4|3.6
O–Phenyl|3.9|4.1|4.5
O–C(=O)R|3.6|4.1|4.5
O–C(=O)Ph|3.8|4.2|5.0
CH=O|2.2|2.4|2.5
C(=O)R, ketone|2.1|2.3|2.6
COOH|2.1|2.3|2.5
COOR|2.0|2.2|2.5
NR₂|2.4|2.6|2.9
NHC(=O)R|2.9|3.3|3.9`.split('\n').map(l=>l.split('|'));
const C13=`10|50|Alkane carbon|osu
40|55|Carbon next to C=C, a ring or C=O|osu
70|110|Alkyne|osu
55|80|Alkyl halide, C–X|osu
60|80|C–O in ethers, alcohols and esters|osu
90|100|Acetal carbon|osu
110|120|Nitrile, C≡N|osu
120|160|Alkene|osu
125|170|Aromatic|osu
165|190|Carboxylic acids, esters, amides and other acid derivatives|osu
200|220|Aldehydes and ketones (listed as above 200)|osu
205|220|C=O in ketones|pur
190|200|C=O in aldehydes|pur
170|185|C=O in acids and esters|pur
125|150|Aromatic ring|pur
115|140|Alkene C=C|pur
50|65|RCH₂OH|pur
40|45|RCH₂Cl|pur
80|100|Alkyne|hw`.split('\n').map(l=>{const p=l.split('|');return[+p[0],+p[1],p[2],'',p[3]]});
/* solvent|1H|13C|HOD */
const NSOL=`Acetic acid-d4|11.65, 2.04|179.0, 20.0|11.6
Acetone-d6|2.05|206.7, 29.9|2.0
Acetonitrile-d3|1.94|118.7, 1.4|2.1
Benzene-d6|7.16|128.4|0.4
Chloroform-d|7.27|77.2|1.5
Cyclohexane-d12|1.38|26.4|–
Deuterium oxide|4.80|–|4.8
Dichloromethane-d2|5.32|54.0|1.5
1,4-Dioxane-d8|3.53|66.7|2.4
DMF-d7|8.03, 2.92, 2.75|163.2, 34.9, 29.8|3.5
DMSO-d6|2.50|39.5|3.3
Methanol-d4|4.87, 3.31|49.2|5.0
Pyridine-d5|8.74, 7.58, 7.22|150.4, 135.9, 123.9|5.0
THF-d8|3.58, 1.73|67.6, 25.4|2.5
Toluene-d8|7.09, 7.00, 6.98, 2.09|137.9, 129.2, 128.3, 125.5, 20.4|0.4
TFA-d|11.50|164.2, 116.6|11.5`.split('\n').map(l=>l.split('|'));
/* impurity|proton|mult|CDCl3|DMSO-d6|D2O */
const IMP=`Water|OH|s|1.56|3.33|–
Acetic acid|CH₃|s|2.10|1.91|2.08
Acetone|CH₃|s|2.17|2.09|2.22
Acetonitrile|CH₃|s|2.10|2.07|2.06
Benzene|CH|s|7.36|7.37|–
tert-Butyl alcohol|CH₃|s|1.28|1.11|1.24
tert-Butyl alcohol|OH|s|–|4.19|–
MTBE|C–CH₃|s|1.19|1.11|1.21
MTBE|OCH₃|s|3.22|3.08|3.22
BHT|ArH|s|6.98|6.87|–
BHT|OH|s|5.01|6.65|–
BHT|ArCH₃|s|2.27|2.18|–
BHT|C(CH₃)₃|s|1.43|1.36|–
Chloroform|CH|s|7.26|8.32|–
Cyclohexane|CH₂|s|1.43|1.40|–
1,2-Dichloroethane|CH₂|s|3.73|3.90|–
Dichloromethane|CH₂|s|5.30|5.76|–
Diethyl ether|CH₃|t, 7|1.21|1.09|1.17
Diethyl ether|CH₂|q, 7|3.48|3.38|3.56
Diglyme|CH₂|m|3.65|3.51|3.67
Diglyme|CH₂|m|3.57|3.38|3.61
Diglyme|OCH₃|s|3.39|3.24|3.37
1,2-Dimethoxyethane|CH₃|s|3.40|3.24|3.37
1,2-Dimethoxyethane|CH₂|s|3.55|3.43|3.60
Dimethylacetamide|CH₃CO|s|2.09|1.96|2.08
Dimethylacetamide|NCH₃|s|3.02|2.94|3.06
Dimethylacetamide|NCH₃|s|2.94|2.78|2.90
DMF|CHO|s|8.02|7.95|7.92
DMF|NCH₃|s|2.96|2.89|3.01
DMF|NCH₃|s|2.88|2.73|2.85
DMSO|CH₃|s|2.62|2.54|2.71
1,4-Dioxane|CH₂|s|3.71|3.57|3.75
Ethanol|CH₃|t, 7|1.25|1.06|1.17
Ethanol|CH₂|q, 7|3.72|3.44|3.65
Ethanol|OH|s|1.32|4.63|–
Ethyl acetate|CH₃CO|s|2.05|1.99|2.07
Ethyl acetate|OCH₂|q, 7|4.12|4.03|4.14
Ethyl acetate|CH₃|t, 7|1.26|1.17|1.24
2-Butanone|CH₃CO|s|2.14|2.07|2.19
2-Butanone|CH₂|q, 7|2.46|2.43|3.18
2-Butanone|CH₃|t, 7|1.06|0.91|1.26
Ethylene glycol|CH₂|s|3.76|3.34|3.65
Grease|CH₃|m|0.86|–|–
Grease|CH₂|br s|1.26|–|–
n-Hexane|CH₃|t|0.88|0.86|–
n-Hexane|CH₂|m|1.26|1.25|–
HMPA|CH₃|d, 9.5|2.65|2.53|2.61
Methanol|CH₃|s|3.49|3.16|3.34
Methanol|OH|s|1.09|4.01|–
Nitromethane|CH₃|s|4.33|4.42|4.40
n-Pentane|CH₃|t, 7|0.88|0.86|–
n-Pentane|CH₂|m|1.27|1.27|–
2-Propanol|CH₃|d, 6|1.22|1.04|1.17
2-Propanol|CH|sept, 6|4.04|3.78|4.02
Pyridine|C2–H|m|8.62|8.58|8.52
Pyridine|C3–H|m|7.29|7.39|7.45
Pyridine|C4–H|m|7.68|7.79|7.87
Silicone grease|CH₃|s|0.07|–|–
THF|CH₂|m|1.85|1.76|1.88
THF|OCH₂|m|3.76|3.60|3.74
Toluene|CH₃|s|2.36|2.30|–
Toluene|ortho and para H|m|7.17|7.18|–
Toluene|meta H|m|7.25|7.25|–
Triethylamine|CH₃|t, 7|1.03|0.93|0.99
Triethylamine|CH₂|q, 7|2.53|2.43|2.57`.split('\n').map(l=>l.split('|'));
/* chromophore|example|transition|nm|epsilon|solvent */
const UV=`C=C|Ethene|π→π*|171|15000|hexane
C=C|1-Pentene|π→π*|178||
C≡C|1-Hexyne|π→π*|180|10000|hexane
C=O|Ethanal|n→π*|290|15|hexane
C=O|Ethanal|π→π*|180|10000|hexane
N=O|Nitromethane|n→π*|275|17|ethanol
N=O|Nitromethane|π→π*|200|5000|ethanol
C–Br|Methyl bromide|n→σ*|205|200|hexane
C–I|Methyl iodide|n→σ*|255|360|hexane
Conjugated diene|Isoprene|π→π*|222|20000|hexane
Conjugated enyne|Enyne ether|π→π*|230|11600|
Conjugated enone|Bicyclic enone|π→π*|242|18000|
Conjugated enone|Bicyclic enone|n→π*|300|100|
Benzene|Benzene|π→π*|180|65000|
Benzene|Benzene|π→π*|200|8000|
Benzene|Benzene|π→π*|254|240|`.split('\n').map(l=>{const p=l.split('|');return[p[0],p[1],p[2],+p[3],p[4]?+p[4]:null,p[5]]});
const VIS=[[400,420,'violet','#7a2fd0'],[420,440,'indigo','#4b2fd0'],[440,490,'blue','#1f6fe0'],[490,570,'green','#2aa84a'],[570,585,'yellow','#e8d21a'],[585,620,'orange','#f08a1d'],[620,780,'red','#d92a2a']];
/* m/z|ion(s) ; loss|neutral */
const MSI=`15|CH₃
17|OH
18|H₂O
19|H₃O, F
26|C₂H₂, CN
27|C₂H₃
28|C₂H₄, CO, H₂CN
29|C₂H₅, CHO
30|CH₂NH₂
31|CH₃O
33|SH, CH₂F
34|H₂S
35, 37|Cl
36, 38|HCl
39|C₃H₃
41|C₃H₅, C₂H₃N
42|C₃H₆, C₂H₂O, C₂H₄N
43|C₃H₇, CH₃CO
44|C₂H₄O
46|NO₂
56|C₄H₈
57|C₄H₉
60|CH₄CO₂
79, 81|Br
80, 82|HBr
91|C₇H₇ (benzyl or tropylium)
127|I
128|HI`.split('\n').map(l=>l.split('|'));
const MSL=`1|H
15|CH₃
17|OH
18|H₂O
19|F
20|HF
27|C₂H₃, HCN
28|C₂H₄, CO
30|CH₂O
31|CH₃O
32|CH₄O, S
33|CH₃ + H₂O, HS
33 (as listed; H₂S weighs 34)|H₂S
35, 37|Cl
36, 38|HCl
42|C₃H₆, C₂H₂O, C₂H₄N
43|C₃H₇, CH₃CO`.split('\n').map(l=>l.split('|'));
const IND=`Gentian violet|yellow|0.0|2.0|blue-violet
Malachite green, first|yellow|0.0|2.0|green
Malachite green, second|green|11.6|14.0|colorless
Thymol blue, first|red|1.2|2.8|yellow
Thymol blue, second|yellow|8.0|9.6|blue
Methyl yellow|red|2.9|4.0|yellow
Bromophenol blue|yellow|3.0|4.6|blue
Congo red|blue-violet|3.0|5.0|red
Methyl orange|red|3.1|4.4|yellow
Bromocresol green|yellow|3.8|5.4|blue
Methyl red|red|4.4|6.2|yellow
Methyl purple|purple|4.8|5.4|green
Litmus|red|4.5|8.3|blue
Methylene blue|colorless|5.0|9.0|dark blue
Bromocresol purple|yellow|5.2|6.8|purple
Bromothymol blue|yellow|6.0|7.6|blue
Phenol red|yellow|6.4|8.0|red
Neutral red|red|6.8|8.0|yellow
Cresol red|yellow|7.2|8.8|reddish-purple
Naphtholphthalein|pale red|7.3|8.7|greenish-blue
Cresolphthalein|colorless|8.2|9.8|purple
Phenolphthalein, first|colorless|8.3|10.0|purple-pink
Phenolphthalein, second|purple-pink|12.0|13.0|colorless
Thymolphthalein|colorless|9.3|10.5|blue
Alizarine yellow R|yellow|10.2|12.0|red
Indigo carmine|blue|11.4|13.0|yellow`.split('\n').map(l=>l.split('|'));
/* organic acidity ladder: name|formula|pKa */
const OPK=`Methanesulfonic acid|CH₃SO₃H|−1.8
Trifluoroacetic acid|CF₃CO₂H|0.5
Trichloroacetic acid|CCl₃CO₂H|0.5
Oxalic acid|HO₂CCO₂H|1.2; 3.7
Dichloroacetic acid|CHCl₂CO₂H|1.3
Pyruvic acid|CH₃COCO₂H|2.4
Fluoroacetic acid|CH₂FCO₂H|2.7
Chloroacetic acid|CH₂ClCO₂H|2.8
Malonic acid|HO₂CCH₂CO₂H|2.8; 5.6
Bromoacetic acid|CH₂BrCO₂H|2.9
2-Hydroxybenzoic acid|HOC₆H₄CO₂H|3.0
4-Nitrobenzoic acid|O₂NC₆H₄CO₂H|3.4
Formic acid|HCO₂H|3.7
Glycolic acid|HOCH₂CO₂H|3.7
4-Chlorobenzoic acid|ClC₆H₄CO₂H|4.0
Benzoic acid|C₆H₅CO₂H|4.2
Acrylic acid|CH₂=CHCO₂H|4.2
Succinic acid|HO₂CCH₂CH₂CO₂H|4.2; 5.7
Acetic acid|CH₃CO₂H|4.8
Propanoic acid|CH₃CH₂CO₂H|4.8
2,2-Dimethylpropanoic acid|(CH₃)₃CCO₂H|5.0
1,3-Cyclohexanedione|C₆H₈O₂|5.3
Thiophenol|C₆H₅SH|6.6
2-Nitrophenol|O₂NC₆H₄OH|7.2
Peroxyacetic acid|CH₃CO₃H|8.2
2,4-Pentanedione|CH₃COCH₂COCH₃|9.0
Benzyl mercaptan|C₆H₅CH₂SH|9.4
Phenol|C₆H₅OH|9.9
Nitromethane|CH₃NO₂|10.3
Methanethiol|CH₃SH|10.3
Methyl acetoacetate|CH₃COCH₂CO₂CH₃|10.6
Malononitrile|CH₂(CN)₂|11.2
2,2,2-Trichloroethanol|CCl₃CH₂OH|12.2
Acetone oxime|(CH₃)₂C=NOH|12.4
Dimethyl malonate|CH₂(CO₂CH₃)₂|12.9
1,3-Cyclopentadiene|C₅H₆|15.0
Benzyl alcohol|C₆H₅CH₂OH|15.4
Methanol|CH₃OH|15.5
Ethanol|CH₃CH₂OH|16.0
Cyclohexanone|C₆H₁₀O|16.7
Acetaldehyde|CH₃CHO|17
2-Propanol|(CH₃)₂CHOH|17.1
2-Methyl-2-propanol|(CH₃)₃COH|18.0
Acetone|CH₃COCH₃|19.3
Ethyl acetate|CH₃CO₂CH₂CH₃|25
Acetylene|HC≡CH|25
Acetonitrile|CH₃CN|25
Dimethyl sulfone|CH₃SO₂CH₃|28
Triphenylmethane|(C₆H₅)₃CH|32
Diphenylmethane|(C₆H₅)₂CH₂|34
Dimethyl sulfoxide|CH₃SOCH₃|35
Ammonia|NH₃|36
Ethylamine|CH₃CH₂NH₂|36
Diethylamine|(CH₃CH₂)₂NH|40
Toluene|C₆H₅CH₃|41
Benzene|C₆H₆|43
Ethylene|CH₂=CH₂|44
Methane|CH₄|about 60`.split('\n').map(l=>l.split('|'));

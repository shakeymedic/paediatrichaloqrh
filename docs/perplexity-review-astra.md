# EM Evidence | Paediatric HALO QRH review

| ID | Finding | Type | Severity | Confidence |
|---|---|---|---|---|
| C01 | The cannula rescue step does not provide a safe ventilation method | clinical | critical | High |
| C02 | Fixed internal shock energy can greatly exceed a small child’s dose | clinical | critical | High |
| C03 | A 30-minute cut-off is presented as a paediatric stopping rule | clinical | critical | High |
| C04 | Pacing pathway can bypass compressions and promotes asynchronous pacing in arrest | clinical | critical | High |
| C05 | Traumatic tension pneumothorax is routed through needle decompression first | clinical | critical | High |
| C06 | Adult front-of-neck technique is assigned by birthday alone | clinical | high | High |
| C07 | Absent CO₂ alone triggers tube removal in neonates | clinical | high | High/moderate |
| C08 | WETFLAG tube formulae can over-insert an infant’s tube | clinical | high | High |
| C09 | The initial external shock ceiling is missing | clinical | high | High |
| C10 | SVT escalation is too rigid and omits neonatal adenosine dosing | clinical | high | High |
| C11 | The sedation box can delay cardioversion and applies routine ketamine to unsuitable children | clinical | high | High |
| C12 | Medical and trauma fluid instructions hide important exceptions | clinical | high | High |
| C13 | Phenytoin loading omits the rate, ceiling and monitoring | clinical | high | High |
| C14 | Bleeding control is explicitly dismissed during maternal arrest | clinical | high | High/moderate |
| C15 | Hysterotomy wording can make two CPR cycles a prerequisite | clinical | high | High |
| C16 | Breech GTN dose is ambiguous and lacks haemodynamic safeguards | clinical | high | High |
| C17 | Thoracotomy Action loses the selection criteria on Prepare | clinical | high | High |
| C18 | Burns Action drops maintenance and conflicts at exactly 10% | clinical | high | High |
| C19 | Escharotomy criteria exclude constricting deep dermal burns | clinical | high | High |
| C20 | Drain sizing rule contradicts the size bands and suction is unqualified | clinical | high | High |
| C21 | The only pericardiocentesis needle allowed is 18 G, even for neonates | clinical | high | High |
| C22 | Fixed canthotomy infiltration can exceed the handbook’s own limit | clinical | high | High/moderate |
| C23 | Tonometry becomes a mandatory gate for sight-saving decompression | clinical | high | High |
| C24 | Posterior packing can overinflate a paediatric Foley or use the wrong device | clinical | high | High |
| C25 | Traumatic maxillofacial haemorrhage has only a TXA loading dose | clinical | high | High |
| C26 | Local anaesthetic “safe doses” are presented without age or block limits | clinical | high | High |
| C27 | IO escalation is reduced to a five-minute wait | clinical | high | High |
| C28 | Five per cent glucose substitute delivers 25% more glucose | clinical | medium | High |
| C29 | Estimated weight is treated as the basis for every dose | clinical | medium | High |
| C30 | Pacing defaults are presented as universal settings | clinical | medium | Moderate |
| C31 | The CVC depth rule is generalised beyond its studied route | clinical | medium | High |
| C32 | Xylometazoline bands include infants and omit age 12 | clinical | medium | High/moderate |
| C33 | Chlorhexidine checklist omits eye and premature-infant safeguards | clinical | medium | High |
| C34 | LAST Action omits the condition for doubling the infusion | clinical | medium | High |
| B01 | Changing tabs skips the start of the read-aloud card | bug | high | High |
| B02 | WETFLAG clips the IO panel on narrow phones | bug | high | High |
| B03 | Printing an individual web card silently loses instructions | bug | high | High |
| B04 | First PDF download fails after going offline | bug | medium | High |
| B05 | Diagram enlargement is pointer-only and focus escapes | bug | medium | High |
| B06 | Printable booklet controls obscure each other on phones | bug | medium | High |
| B07 | Printable booklet checklists cannot be operated by keyboard | bug | medium | High |
| B08 | Searching for debrief hides the debrief | bug | low | High |
| B09 | Lipid rescue location is an unfilled template | bug | low | High |

## Scope and evidence

Reviewed 26 December 2026, commit `884c8ae`, version 1.3. I reviewed the clinical text across all 31 source pages, including both versions of each of the 13 procedures, the quick tables, WETFLAG and the debrief. There is no interactive dose calculator or formal numerical clinical score. I checked printed calculations, examples, boundary cases and repeat instructions. This is a defect review, not clinical sign-off. **Resolve the critical findings before relying on these cards for read-aloud resuscitation guidance.**

Critical means a credible immediate risk of fatal mismanagement. High means a material risk of harmful treatment, delay or lost instructions. Medium means a conditional safety problem or substantial barrier; low means a more limited navigation or content defect. Confidence concerns the discrepancy, not the probability of harm. Where UK protocols differ I have identified the scope problem rather than treated a single local practice as a national rule.

## Clinical findings

### C01. The cannula rescue step does not provide a safe ventilation method

clinical · critical · Confidence: High

`index.html:2796–2802, 2881–2887`

The read-aloud instruction connects a bag via a syringe barrel to a 14–18 G cannula, specifies a flow with a 4 L/min floor and says to watch chest rise only. Bagging is not the narrow-bore system described by APA/DAS. Neither full expiration nor an exit route is required here. This risks ineffective oxygenation or gas trapping in complete obstruction. [APA/DAS, failed ventilation in children aged 1–8](https://database.das.uk.com/files/APA3-CICV-FINAL.pdf); [South Thames Paediatric Network, emergency front-of-neck access, §§2–3](https://stpn.uk/wp-content/uploads/2026/02/STPN-Emergency-Front-of-Neck-Access-Guidance.pdf); [North West and North Wales transport guidance, front-of-neck procedures](https://www.nwts.nhs.uk/_file/6WrTRRsIqN_319591.pdf).

**Suggested fix:** Replace both versions with the locally stocked, trained device pathway. Specify delivery limits, upper-airway patency, full expiration before reinflation, failure criteria and immediate definitive rescue. Do not mix flow rules between devices.

### C02. Fixed internal shock energy can greatly exceed a small child’s dose

clinical · critical · Confidence: High

`index.html:1246, 1316`

Both thoracotomy cards prescribe 10–20 J internally at every weight. For a 5 kg infant that is 2–4 J/kg. The paediatric trauma manual specifies 1 J/kg; Sheffield specifies 0.5 J/kg below 10 kg. The protocols differ but neither supports 10–20 J as a universal starting dose. [APAGBI-hosted Paediatric Trauma Anaesthesia Manual, pp. 11–12](https://www.apagbi.org.uk/images/information%20and%20resources/professional%20resources/paediatrictraumaanaesthesiamanualv5.5.pdf); [Sheffield Children’s Resuscitation Handbook, p. 15](https://www.sheffieldchildrens.nhs.uk/download/1218/resuscitation/40222/resus-handbook.pdf).

**Suggested fix:** Agree an internal-paddle schedule with paediatric cardiology and the device lead, specify weight, initial energy and escalation, and separate it visually from external shocks.

### C03. A 30-minute cut-off is presented as a paediatric stopping rule

clinical · critical · Confidence: High

`index.html:1344`

The Action card lists over 30 minutes without ROSC or absent visible cardiac activity as stand-alone stop criteria. RCUK advises against termination rules for children in any setting. A generic time limit is not the same as a senior decision after correcting reversible causes. [RCUK 2025, Ethics: termination of resuscitation](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/ethics-guidelines); [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines).

**Suggested fix:** Remove the automatic triggers. Prompt a senior team decision considering reversibility, response, injuries, setting and the relevant specialist pathway.

### C04. Pacing pathway can bypass compressions and promotes asynchronous pacing in arrest

clinical · critical · Confidence: High

`index.html:1894–1900, 1945, 1971–1986, 2024`

The fallback waits for no pulse before switching to arrest care. A child with a pulse, HR below 60/min and poor perfusion despite adequate respiratory support needs compressions. The card also instructs non-demand pacing during CPR or with no intrinsic rhythm. RCUK reserves pacing for selected causes; Evelina excludes PEA/asystole and warns of R-on-T with fixed pacing. [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines); [RCUK paediatric arrhythmia algorithm](https://www.resus.org.uk/sites/default/files/2025-10/Paediatric%20arrhythmia%20algorithm%202025.pdf); [Evelina London, emergency transcutaneous pacing, pp. 1–2](https://www.evelinalondon.nhs.uk/resources/our-services/hospital/south-thames-retrieval-service/critical-care-emergency-transcutaneous-pacing.pdf).

**Suggested fix:** Lead with oxygenation, ventilation, perfusion and the CPR trigger. Separate selected bradyarrhythmias with output from pulseless arrest. Remove routine asynchronous pacing during CPR.

### C05. Traumatic tension pneumothorax is routed through needle decompression first

clinical · critical · Confidence: High

`index.html:1200–1210, 1282–1293, 1557–1558, 1649–1656`

The drain cards say needle first without distinguishing trauma. Neither thoracotomy card prompts bilateral decompression in traumatic arrest. RCUK specifies thoracostomy in trauma and bilateral thoracostomies in traumatic arrest even without signs of tension. NICE NG39 1.4.1–2 specifies in-hospital open thoracostomy then drain for traumatic tension and gives the pre-imaging instability criteria. [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines); [NICE NG39, major trauma](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations); [North West Children’s ODN, chest drain guideline, pp. 3–8](https://northwestchildrensodnhub.nhs.uk/wp-content/uploads/2026/03/Chest-drain-guideline-ver-1-FINAL-ratified-13.02.26.pdf).

**Suggested fix:** Split traumatic arrest, unstable chest trauma and non-traumatic tension. Put bilateral thoracostomies and simultaneous treatment of haemorrhage, hypoxia and tamponade at the start of the trauma pathway. Include a size-appropriate technique and trained operator.

### C06. Adult front-of-neck technique is assigned by birthday alone

clinical · high · Confidence: High

`index.html:799–801, 2766, 2785–2790, 2811–2818, 2863, 2895–2906, 3292`

The card mandates adult bougie, 6.0 cuffed tube and adult insertion distances from the eighth birthday. It even assigns age eight to both equipment bands. DAS 2025 describes adults; the paediatric algorithm includes age eight. UK paediatric guidance considers anatomy, size, kit and skill, not a guaranteed fit at eight. [DAS 2025, adult intubation, Plan D](https://www.sciencedirect.com/science/article/pii/S0007091225006932); [APA/DAS, failed ventilation in children aged 1–8](https://database.das.uk.com/files/APA3-CICV-FINAL.pdf); [South Thames Paediatric Network, emergency front-of-neck access, §§2–3](https://stpn.uk/wp-content/uploads/2026/02/STPN-Emergency-Front-of-Neck-Access-Guidance.pdf); [North West and North Wales transport guidance, front-of-neck procedures](https://www.nwts.nhs.uk/_file/6WrTRRsIqN_319591.pdf).

**Suggested fix:** Use a locally approved paediatric decision aid with compatible tube and introducer sizes, alternative rescue and senior airway/ENT activation at declaration. Update the overview and debrief too.

### C07. Absent CO₂ alone triggers tube removal in neonates

clinical · high · Confidence: High for the CO₂ conflict; moderate for the replacement technique

`index.html:2832, 2914–2921`

The warning acknowledges unreliable CO₂, but the failure box unconditionally says to withdraw the tube and suggests putting a syringe barrel into a neonatal tracheal opening. RCUK warns of false negatives with low or absent cardiac output at birth. The cited UK rescue pathway uses a suction catheter to guide reinsertion, not this barrel manoeuvre. [RCUK 2025, Newborn resuscitation](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/newborn-resuscitation-and-support-transition-infants-birth); [North West and North Wales transport guidance, front-of-neck procedures](https://www.nwts.nhs.uk/_file/6WrTRRsIqN_319591.pdf).

**Suggested fix:** Give explicit immediate checks for displacement, obstruction, ventilation and perfusion alongside clinical confirmation. Replace the improvised neonatal instruction with an agreed specialist rescue sequence.

### C08. WETFLAG tube formulae can over-insert an infant’s tube

clinical · high · Confidence: High

`index.html:741–743, 797–798, 2400, 2497, 3196–3201`

Age in years divided by two plus 12 gives about 12 cm orally at birth. The neonatal table gives 8.5 cm at 38–40 weeks and 5.5 cm at 23–24 weeks. The 3.0–3.5 mm neonatal range also omits 2.5 mm for very small preterm infants. The nasal formula is not universal either. [NHS South East neonatal airway guide, appendices 1–2](https://neonatalnetworkssoutheast.nhs.uk/wp-content/uploads/2023/04/Neonatal-Airway.pdf); [Leicester Children’s intensive care, appendix 1, p. 13](https://secure.library.leicestershospitals.nhs.uk/PAGL/Shared%20Documents/Endotracheal%20Tube%20Management%20UHL%20Childrens%20Intensive%20Care%20Guideline.pdf); [RCUK paediatric emergency drug chart, February 2026](https://www.resus.org.uk/sites/default/files/2026-02/RCUK%20G2025%20PAED%20PET%20Feb%2026%20V3.pdf); [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines).

**Suggested fix:** Restrict formulae to validated age bands. Supply a gestation/weight table for newborns and an infant row, with depth reference point, confirmation and cuff pressure monitoring. Do not use oral depths for a surgical airway.

### C09. The initial external shock ceiling is missing

clinical · high · Confidence: High

`index.html:731–733, 817, 2973–2975, 3105–3108, 3184–3190`

The only numerical ceiling shown is 360 J. Applying 4 J/kg to a 60 kg adolescent gives 240 J initially. RCUK advises not exceeding the usual adult shock energy (120–200 J depending on device) initially; the higher limit is for refractory VF/pVT. [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines); [RCUK paediatric emergency drug chart, February 2026](https://www.resus.org.uk/sites/default/files/2026-02/RCUK%20G2025%20PAED%20PET%20Feb%2026%20V3.pdf).

**Suggested fix:** Show the local device’s adult ceiling beside every initial 4 J/kg instruction. Keep the refractory escalation and synchronised cardioversion separate.

### C10. SVT escalation is too rigid and omits neonatal adenosine dosing

clinical · high · Confidence: High

`index.html:2953–2959, 3006–3007, 3024–3032, 3066–3072, 3118–3124`

Failed adenosine leads automatically to a shock even if still compensated. Conversely the absolute ban on adenosine in compromised SVT contradicts the RCUK option when suitable IV access exists and synchronised shock is delayed. The chart’s infant/child doses are not the neonatal schedule. There is no explicit running 12-lead during adenosine. [RCUK paediatric arrhythmia algorithm](https://www.resus.org.uk/sites/default/files/2025-10/Paediatric%20arrhythmia%20algorithm%202025.pdf); [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines); [RCUK paediatric emergency drug chart, February 2026](https://www.resus.org.uk/sites/default/files/2026-02/RCUK%20G2025%20PAED%20PET%20Feb%2026%20V3.pdf).

**Suggested fix:** Branch on perfusion and QRS width. Prioritise immediate synchronised cardioversion in decompensation without waiting for drugs. Include the narrow exception, early cardiology advice and ECG recording. For neonates use the chart’s 150 micrograms/kg initial dose and 50–100 micrograms/kg increments every 1–2 min to 300 micrograms/kg maximum per dose.

### C11. The sedation box can delay cardioversion and applies routine ketamine to unsuitable children

clinical · high · Confidence: High

`index.html:2265, 2274, 2300–2312, 2959, 2991–2996, 3009, 3060, 3078–3082`

Prepare includes a no-delay exception, but Action instructs sedation first. Both procedures offer 1–2 mg/kg IV across all ages. RCEM’s routine ED regimen starts at 1 mg/kg over at least 60 seconds with incremental top-ups, excludes under-ones and flags significant cardiac disease and specific ocular pathology. At 2995 capnography is restricted to intubation, not depth of sedation. [RCUK paediatric arrhythmia algorithm](https://www.resus.org.uk/sites/default/files/2025-10/Paediatric%20arrhythmia%20algorithm%202025.pdf); [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines); [RCEM, ketamine procedural sedation in children, pp. 4–8](https://rcem.ac.uk/wp-content/uploads/2022/02/Ketamine_Procedural_Sedation_-for_Children_in_EDs_Feb_2020.pdf); [NICE CG112, 1.1.3 and 1.7.2](https://www.nice.org.uk/guidance/cg112/chapter/Recommendations).

**Suggested fix:** Put “do not delay emergency cardioversion” on Action. Separate expert resuscitation anaesthesia from routine ED sedation; gate by age, physiology, contraindications and staffing. Include analgesia, airway rescue and capnography for deep sedation where feasible.

### C12. Medical and trauma fluid instructions hide important exceptions

clinical · high · Confidence: High

`index.html:750–755, 3204–3210`

“Medical” permits repeated 10 mL/kg boluses to 40–60 mL/kg without limiting that total to hypovolaemic/distributive shock. For suspected sepsis NICE caps each bolus at 250 mL: a 40 kg child would get 400 mL here. Cardiogenic shock needs individual, smaller volumes. The trauma row can also direct crystalloid in active hospital bleeding despite NICE 1.5.23. RCUK’s 20 mL/kg haemorrhage limit is not a target. [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines); [NICE NG254, 1.9.2, p. 34](https://www.nice.org.uk/guidance/ng254/resources/suspected-sepsis-in-under-16s-recognition-diagnosis-and-early-management-pdf-66144017065669); [NICE NG39, major trauma](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations).

**Suggested fix:** Separate sepsis, cardiogenic and haemorrhagic shock from other indications. State reassessment and early vasoactive escalation, and prioritise the paediatric major haemorrhage protocol and blood components for active in-hospital bleeding.

### C13. Phenytoin loading omits the rate, ceiling and monitoring

clinical · high · Confidence: High

`index.html:3219`

The only IV instruction is 20 mg/kg. Rapid administration risks bradycardia or asystole. At 80 kg it also gives 1.6 g, above the RCUK 1.5 g limit. The abbreviated pathway gives no repeat interval or instruction to count pre-hospital benzodiazepines. [RCUK emergency algorithms, p. 12](https://www.resus.org.uk/sites/default/files/2026-02/RCUK%20Paediatric%20emergency%20algorithms%20and%20resources%20Feb%2026%20V6.pdf); [NICE NG217, §7.1](https://www.nice.org.uk/guidance/ng217/chapter/7-Treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures).

**Suggested fix:** If retaining second-line treatment, specify phenytoin over 20 min, maximum 1.5 g, with ECG/BP monitoring. Include the 5–10 min benzodiazepine interval, two-dose total including pre-hospital treatment and the levetiracetam ceiling of 4.5 g.

### C14. Bleeding control is explicitly dismissed during maternal arrest

clinical · high · Confidence: High for haemorrhage control; moderate for extrapolation to adolescent hysterotomy

`index.html:894, 912, 966, 997–1000`

“Ignore bleeding” assumes no flow during CPR. The UK obstetric arrest guidance requires treatment of haemorrhage, including significant bleeding following hysterotomy. The card also lists TXA 15 mg/kg routinely without distinguishing trauma from postpartum haemorrhage. At 40 kg this gives 600 mg; NICE 1.10.35 specifies 1 g IV over 10 minutes for PPH. [Defence Medical Services, resuscitation in pregnancy: hysterotomy](https://cgo.mod.uk/clinical-guidelines-for-operations/resuscitation-guidelines/resuscitation-in-pregnancy/); [Faculty of Pre-Hospital Care, pp. 9–12](https://fphc.rcsed.ac.uk/media/3923/consensus-statement-pregnant-pt.pdf); [NICE NG235, intrapartum care](https://www.nice.org.uk/guidance/ng235/chapter/Recommendations).

**Suggested fix:** Allocate concurrent haemorrhage control and blood provision without interrupting CPR or delivery. Identify the indication and use the agreed obstetric haemorrhage regimen; do not automatically transfer a trauma dose into PPH.

### C15. Hysterotomy wording can make two CPR cycles a prerequisite

clinical · high · Confidence: High

`index.html:856, 939, 961`

Both pages set the goal as delivery after the second cycle. This can impose extra waiting where a skilled team is ready, particularly after an unwitnessed or pre-hospital arrest. Current RCUK wording is early preparation and performance as soon as possible at the arrest site, not a mandatory wait. [RCUK 2025, Special circumstances](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines); [Defence Medical Services, resuscitation in pregnancy: hysterotomy](https://cgo.mod.uk/clinical-guidelines-for-operations/resuscitation-guidelines/resuscitation-in-pregnancy/).

**Suggested fix:** Keep preparation at recognition, specify the no-immediate-response decision and remove the cycle gate. Confirm landmarks concurrently with preparation.

### C16. Breech GTN dose is ambiguous and lacks haemodynamic safeguards

clinical · high · Confidence: High

`index.html:1083, 1151–1153`

“400 mcg (1–2 puffs)” gives two different totals; Action only says 400 micrograms. NHS GGC specifies 400 micrograms per spray, 400–800 micrograms total, and warns of profound hypotension. The prerequisite IV access, haemodynamic monitoring and vasopressor readiness are absent. [NHS GGC, emergency cervico-uterine relaxation, guideline 492](https://rightdecisions.scot.nhs.uk/ggc-clinical-guideline-platform/maternity/allergy-anaphylaxis-and-critical-care-maternity/gtn-nitroglycerin-for-emergency-cervico-uterine-relaxation-492/); [NHS Scotland, breech guideline: head entrapment](https://www.rightdecisions.scot.nhs.uk/media/yrchzet1/1196-breech-guidelines-v1.pdf).

**Suggested fix:** Specify dose per actuation, intended total and local repeat rule. Require obstetric/anaesthetic direction, assess hypovolaemia, and state the monitoring and circulatory support prerequisites.

### C17. Thoracotomy Action loses the selection criteria on Prepare

clinical · high · Confidence: High

`index.html:1202–1209, 1282–1286`

“PENETRATING + SOL = PROCEED” drops injury site, elapsed time, suitability of the rhythm, team capability and exclusions. Even the handbook’s own penetrating chest/epigastric and under-15-minute restrictions disappear. Regional paediatric pathways differ; electrical activity alone is not an unconditional instruction to operate. [RCUK 2025 traumatic cardiac arrest algorithm](https://www.resus.org.uk/sites/default/files/2025-10/Traumatic%20cardiac%20arrest%20algorithm%202025.pdf); [Northern Trauma Network, paediatric arrest pathways](https://traumanorth.org.uk/files/pdf/ntn-children's-traumatic-cardiac-arrest-v4-final.pdf); [Yorkshire and Humber paediatric major trauma, pp. 13–14](https://www.sheffieldchildrens.nhs.uk/download/1019/burns-and-trauma/8152/paediatric-major-trauma-guidelines.pdf).

**Suggested fix:** Carry the locally approved mechanism, time since loss of signs of life, exclusions and skills/equipment/environment checks onto Action. Distinguish organised activity from agonal complexes and use a senior decision.

### C18. Burns Action drops maintenance and conflicts at exactly 10%

clinical · high · Confidence: High

`index.html:825, 1377–1382, 1477–1484`

Prepare uses over 10% and adds maintenance. Action uses at least 10% and omits maintenance. With the printed formula a 10 kg child at 15% receives 450 mL replacement in 24 hours, not the entire fluid requirement. The Northern network supports this modified Parkland method plus maintenance; KIDS uses a different replacement schedule. [Northern Burn Care Network, pp. 14–16](https://www.northern-burncare-network.nhs.uk/_common/getdocument?id=383078); [KIDS NTS, burns: initial management, December 2025](https://kids.bwc.nhs.uk/wp-content/uploads/2025/12/Burns-full-guide-Dec-2025-edit.pdf); [RCEMLearning, Major trauma: burns, Escharotomy](https://www.rcemlearning.org/reference/major-trauma-burns/).

**Suggested fix:** Choose the receiving network’s protocol and reproduce the threshold, maintenance, time from injury, prior fluids, monitoring and titration on both pages. Do not combine coefficients from different protocols.

### C19. Escharotomy criteria exclude constricting deep dermal burns

clinical · high · Confidence: High

`index.html:1374–1377, 1471–1477, 1528`

Full thickness is an absolute gate and fluids are labelled first. Deep partial-thickness circumferential burns can also restrict ventilation or perfusion and require emergency release. The displayed 2% referral threshold is not a minimum for full-thickness burns. [RCEMLearning, Major trauma: burns, Escharotomy](https://www.rcemlearning.org/reference/major-trauma-burns/); [British Burn Association, national referral thresholds, p. 5](https://www.britishburnassociation.org/wp-content/uploads/2018/02/National-Burn-Care-Referral-Guidance-2012.pdf); [KIDS NTS, burns: initial management, December 2025](https://kids.bwc.nhs.uk/wp-content/uploads/2025/12/Burns-full-guide-Dec-2025-edit.pdf).

**Suggested fix:** Use physiological compromise with deep dermal or full-thickness injury, urgent burns advice and parallel resuscitation. Make full-thickness referral independent of area.

### C20. Drain sizing rule contradicts the size bands and suction is unqualified

clinical · high · Confidence: High

`index.html:805, 1562–1565, 1597, 1643, 1698`

At 12 years the uncuffed formula gives 7 mm, so four times the tube size gives 28 Fr against the stated 12–24 Fr. The North West guide uses that estimate for a larger drain, not all drains. CATS gives −5 to −10 cmH₂O only if suction is being used. [North West Children’s ODN, chest drain guideline, pp. 3–8](https://northwestchildrensodnhub.nhs.uk/wp-content/uploads/2026/03/Chest-drain-guideline-ver-1-FINAL-ratified-13.02.26.pdf); [CATS, pleural disease and chest drain insertion, pp. 4–7](https://cats.nhs.uk/wp-content/uploads/cats_pleural_2026.pdf).

**Suggested fix:** Select by indication, child size and local kit. Label large-bore estimates and give an explicit suction decision rather than an automatic pressure.

### C21. The only pericardiocentesis needle allowed is 18 G, even for neonates

clinical · high · Confidence: High

`index.html:1747, 1782, 1787, 1826, 1835, 1861`

Both cards insist on 18 G and the Action card directs all arrests straight to an unguided approach. UK neonatal guidance uses a 22/24 G cannula for emergency drainage and ultrasound where available without life-threatening delay. [NHS GGC neonatal PICC guidance, emergency pericardiocentesis](https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/neonatology/peripherally-inserted-central-catheters-picc-lines-neonatology-guideline/); [Worcestershire Acute, pericardiocentesis](https://apps.worcsacute.nhs.uk/KeyDocumentPortal/Home/DownloadFile/3466); [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines).

**Suggested fix:** Add an explicit neonatal pathway, including PICC-associated tamponade, appropriate kit and the most experienced operator. Distinguish no time for ultrasound from arrest with immediately available guidance.

### C22. Fixed canthotomy infiltration can exceed the handbook’s own limit

clinical · high · Confidence: High for calculation; moderate for applicability to individual products

`index.html:564, 2236, 2267, 2312, 2595`

Two mL of 1% lidocaine contains 20 mg. In a 3 kg infant that is 6.7 mg/kg against the handbook’s 5 mg/kg limit with adrenaline. The UK product checked is indicated above one year and requires weight-based dosing; it does not validate a universal 2 mL volume. [UK lidocaine 1% with adrenaline SmPC, §§4.1–4.2](https://www.medicines.org.uk/emc/product/2397/smpc).

**Suggested fix:** Specify formulation and adrenaline strength. Give a weight-limited volume and total dose check including other local anaesthetic, with a separate infant pathway.

### C23. Tonometry becomes a mandatory gate for sight-saving decompression

clinical · high · Confidence: High

`index.html:2218–2227, 2240, 2300–2310`

The tonometer is optional in the kit, but Action requires a measured pressure above 40 mmHg. RCEM describes a clinical diagnosis, not a mandatory tonometry result. Using low pressure to exclude rupture may also invite measurement in an injured open globe. [RCEMLearning, Recognition of orbital compartment syndrome](https://www.rcemlearning.org/foamed/sight-for-sore-eyes/); [RCEMLearning, Ocular trauma](https://www.rcemlearning.co.uk/reference/ocular-trauma/).

**Suggested fix:** Treat raised IOP as supportive. Give the clinical decision pathway if no tonometer is available, avoid pressure or tonometry if rupture is suspected, and do not wait for imaging.

### C24. Posterior packing can overinflate a paediatric Foley or use the wrong device

clinical · high · Confidence: High

`index.html:2413–2414, 2436, 2451–2457, 2519–2520, 2530–2532`

The fallback says inflate any 8–10 Fr Foley with 10 mL. UK-listed catheters at those sizes include 3 and 5 mL balloons. There is no confirmation of pharyngeal position before inflation. The fracture sequence then requires anterior and posterior balloons although a Foley or the listed 7.5 cm pack is not a two-balloon Epistat. [HSC Northern Ireland catheter catalogue, pp. 3–4, 21](https://bso.hscni.net/wp-content/uploads/2026/08/CodeBook-Catheters_Sept26.pdf); [RCEMLearning, Acute epistaxis: failure of anterior packing](https://www.rcemlearning.co.uk/reference/epistaxis/); [RAPID RHINO device catalogue](https://rapidrhino.com/products/); [RCEMLearning, maxillofacial bleeding control](https://www.rcemlearning.co.uk/foamed/floating-in-the-face-of-danger-maxfax-injuries-in-the-ed/).

**Suggested fix:** Require specialist direction, verification of position and device-specific limits. Separate posterior rescue from the dual-balloon splint. Name compatible kit and remove the universal volume and interchangeable-device wording.

### C25. Traumatic maxillofacial haemorrhage has only a TXA loading dose

clinical · high · Confidence: High

`index.html:2418, 2442, 2521, 2550–2554`

The 15 mg/kg over 10 min, maximum 1 g, loading dose fits RCUK for major trauma. The only Action dose sits under posterior epistaxis. No trauma time limit or subsequent infusion is shown. NICE 1.5.5 excludes starting beyond 3 hours after trauma unless hyperfibrinolysis is evident. [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines); [NICE NG39, major trauma](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations); [South Thames, post-tonsillectomy bleed, pp. 1, 2, 5](https://stpn.uk/wp-content/uploads/2025/10/STPN-Post-Tonsillectomy-Bleed-Guideline-FINAL.pdf).

**Suggested fix:** Add a separate major-trauma branch with time of injury and previous doses. Include RCUK’s 2 mg/kg/hour infusion, maximum 1 g, for at least 8 hours or until bleeding stops. Do not apply the trauma schedule indiscriminately to ENT bleeding.

### C26. Local anaesthetic “safe doses” are presented without age or block limits

clinical · high · Confidence: High

`index.html:2593–2598`

The table offers prilocaine at 5 or 7 mg/kg even to neonates. The UK injection checked excludes infants under six months because of methaemoglobinaemia and gives up to 5 mg/kg for older children. The 2 mg/kg bupivacaine and 3 mg/kg ropivacaine figures are not universal neonatal or route-independent limits either. [UK prilocaine 1% injection SmPC, §§4.1–4.4](https://www.medicines.org.uk/emc/product/870/smpc/print); [UK bupivacaine SmPC, §4.2](https://www.medicines.org.uk/emc/product/102135/smpc); [UK ropivacaine SmPC, §§4.2 and 4.4](https://www.medicines.org.uk/emc/product/1498/smpc).

**Suggested fix:** Replace the generic maximum table with locally approved, product-, age- and block-specific limits. Include cumulative exposure and explicit neonatal restrictions. Do not infer an adrenaline allowance across formulations.

### C27. IO escalation is reduced to a five-minute wait

clinical · high · Confidence: High

`index.html:809, 2059, 2096, 2138, 3254–3257`

“If no IV in 5 mins” omits the two-attempt limit in shock and immediate IO when IV access is likely difficult in arrest. “Convert to IO” also fails to distinguish using functioning access from spending time inserting a new central line. The single distal femur distance is not age adjusted. [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines); [NICE NG39, major trauma](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations); [North West Children’s ODN, IO sites, pp. 6–8](https://northwestchildrensodnhub.nhs.uk/wp-content/uploads/2025/01/IO-guideline-ver-1-with-lidocaine-13.02.25-FINAL-1.pdf).

**Suggested fix:** Show the earlier of two attempts or five minutes in shock, earlier IO where indicated, and use of existing access. Link to locally taught age- and device-specific landmarks rather than a fixed distance above a lateral condyle.

### C28. Five per cent glucose substitute delivers 25% more glucose

clinical · medium · Confidence: High

`index.html:778–779, 3234–3236`

2 mL/kg of 10% supplies 0.20 g/kg. The stated 5 mL/kg of 5% supplies 0.25 g/kg, not the RCUK bolus. For 20 kg that is 5 g rather than 4 g. The recheck interval is consistent. [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines); [RCUK paediatric emergency drug chart, February 2026](https://www.resus.org.uk/sites/default/files/2026-02/RCUK%20G2025%20PAED%20PET%20Feb%2026%20V3.pdf).

**Suggested fix:** Keep the standard 10% presentation. If a locally authorised 5% substitution is retained, 4 mL/kg is the arithmetic equivalent. Show the mass dose and an independent concentration check.

### C29. Estimated weight is treated as the basis for every dose

clinical · medium · Confidence: High

`index.html:606, 722–724, 3153–3157, 3176–3180`

The guide points straight to tape/formulae and says all doses use estimated weight. RCUK prioritises a reliable parent-reported weight when measurement is unavailable, then length adjusted for habitus. It distinguishes actual weight at normal BMI from ideal weight for most emergency drugs at high BMI. The equations also stop at 12. [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines); [RCUK paediatric emergency drug chart, February 2026](https://www.resus.org.uk/sites/default/files/2026-02/RCUK%20G2025%20PAED%20PET%20Feb%2026%20V3.pdf).

**Suggested fix:** State the hierarchy and put an adolescent and high-BMI prompt beside the table. Keep age equations as last-resort estimates, not a blanket dosing instruction.

### C30. Pacing defaults are presented as universal settings

clinical · medium · Confidence: Moderate: device and local analgesia protocols vary

`index.html:813–814, 1897–1904, 1936–1941, 1965–1976, 1986–1998`

The 10 kg split leaves exactly 10 kg uncovered and dictates adult pads above it. The Evelina protocol uses 25 kg/8 years for its equipment, an age- and condition-dependent rate and different starting outputs by consciousness. The universal morphine 0.1 mg/kg IV is twice the starting IV neonatal pain dose in the West of Scotland monograph. [Evelina London, emergency transcutaneous pacing, pp. 1–2](https://www.evelinalondon.nhs.uk/resources/our-services/hospital/south-thames-retrieval-service/critical-care-emergency-transcutaneous-pacing.pdf); [West of Scotland neonatal IV morphine monograph, treatment of pain](https://www.perinatalnetwork.nhs.scot/wp-content/uploads/2022/11/Morphine-WoS_PI.pdf).

**Suggested fix:** Name the device and local pad limits, cover boundary weights and tailor output and rate. Replace blanket analgesic doses with an age- and physiology-specific titration protocol. Do not infer one national pad cut-off.

### C31. The CVC depth rule is generalised beyond its studied route

clinical · medium · Confidence: High

`index.html:2061–2068, 2103–2115, 2172`

The arithmetic matches Andropoulos, but the study concerned right internal jugular and subclavian placements. The card applies it to a supraclavicular brachiocephalic approach without specifying side. Ultrasound and the later CXR do not validate that initial depth estimate for either side. [Andropoulos et al., original study](https://pubmed.ncbi.nlm.nih.gov/11574350/); [Association of Anaesthetists, Safe vascular access 2025, insertion](https://onlinelibrary.wiley.com/doi/full/10.1111/anae.16727).

**Suggested fix:** Label the actual validation population and routes. Use a locally approved side- and approach-specific length estimate with tip confirmation before use.

### C32. Xylometazoline bands include infants and omit age 12

clinical · medium · Confidence: High for the age gap; moderate for formulation applicability

`index.html:2417, 2443`

The advice uses 0.05% spray below 12 and 0.1% above 12. There is no lower age, actuation dose or rule at 12. The UK 0.05% child drops checked are contraindicated below six; a 0.1% combination spray is licensed from 12 for congestion. Neither is an epistaxis dosing protocol. [UK Otrivine Child 0.05% drops SmPC, §§4.2–4.3](https://www.medicines.org.uk/emc/product/6156/smpc); [MHRA, 1 mg/mL combination spray, §8](https://www.gov.uk/government/publications/public-assessment-report-of-the-reclassification-of-sudafed-plus-blocked-nose-1mg50mgml-nasal-spray-solution/sudafed-plus-blocked-nose-1mg50mgml-nasal-spray-solution-pubic-assessment-report-par).

**Suggested fix:** Identify the actual formulation, age boundaries and maximum dose. Obtain an explicit local ENT/pharmacy protocol for off-label haemostasis, particularly in younger children.

### C33. Chlorhexidine checklist omits eye and premature-infant safeguards

clinical · medium · Confidence: High

`index.html:1573, 1609, 1745, 1781, 2075, 2108, 2234`

The canthotomy kit lists unqualified chlorhexidine next to topical eye medicines. Accidental ocular exposure can cause lasting corneal injury. Other cards include premature infants without precautions against pooling and chemical burns from aqueous as well as alcohol-based products. [MHRA, chlorhexidine eye injury warning](https://assets.publishing.service.gov.uk/media/69cba097b5ac47b0874f3f23/Chlorhexidine_updates_to_Patient_Information_Leaflet.pdf); [MHRA, chlorhexidine burns in premature infants](https://www.gov.uk/drug-safety-update/chlorhexidine-solutions-reminder-of-the-risk-of-chemical-burns-in-premature-infants).

**Suggested fix:** Specify an approved periocular preparation and eye protection. Add neonatal antisepsis guidance: minimal amount, avoid pooling, remove soaked materials and inspect skin.

### C34. LAST Action omits the condition for doubling the infusion

clinical · medium · Confidence: High

`index.html:2634–2636, 2655–2657, 2720–2722, 2740`

Action says to double the infusion any time after five minutes, without repeating the instability condition on that line. Prepare qualifies it, and the stop instruction conflicts with an unconditional increase. The Association QRH requires persistent instability or deterioration. [Association of Anaesthetists QRH 3-10, v2, Box A](https://ra-uk.org/media/u3bpwtgs/qrh_3-10_local_anaesthetic_toxicity_v2_june_2023.pdf); [RCUK 2025, Special circumstances](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines).

**Suggested fix:** Put the condition immediately before both repeat bolus and rate increase. Retain the cumulative cap, record all boluses and stop on stability.

## Software and content defects

### B01. Changing tabs skips the start of the read-aloud card

bug · high · Confidence: High

`build/app.js:40–56`; `build/web.css:55`

Scroll 1,500 CSS px down DC Cardioversion Prepare, then tap Action. At 320 × 568 the panel began 1,271 px above the viewport, showing shock reassessment; at 360 × 568 it showed defibrillation. The sticky tab’s current rectangle plus scrollY replicates the old offset.

**Suggested fix:** Measure a non-sticky anchor and scroll the new panel heading below both bars. Test both directions after long scrolls and on direct #action entry.

### B02. WETFLAG clips the IO panel on narrow phones

bug · high · Confidence: High

`index.html:3242–3258`; `build/web.css:65, 139–143`

The three lower boxes remain in one flex row outside the scrolling table. At 320 px the IO box ran from x=291 to 369 but the page clipped at x=304. It was also clipped at 360 and 375 px. Scrolling the table cannot reveal this separate box.

**Suggested fix:** Stack the lower boxes on small screens, allow wrapping and test the entire text at 320 px and enlarged font sizes.

### B03. Printing an individual web card silently loses instructions

bug · high · Confidence: High

`index.html:487–514`; `build/web.css:65, 75–86, 128–132`

The print sheet unhides both tabs but retains web typography and a fixed A4 height with overflow hidden. In Chrome print output from dc-cardioversion.html, “Recurrent SVT” and “torsades” were absent; severe-max-fax-bleed.html lost “CT face”. All 13 Prepare panels exceeded the print box. This is distinct from the committed booklet PDF.

**Suggested fix:** Print the booklet layouts for the selected pages, or allow normal paginated flow. Compare rendered PDF text with source, including the last action and fallback box on every card.

### B04. First PDF download fails after going offline

bug · medium · Confidence: High

`build/build.mjs:139–143, 294–308`; `build/sw.template.js:18–27`

The website offers a PDF even though installation explicitly skips it. With a fresh activated worker and the local server stopped, both HTML requests returned 200 but fetching the PDF raised TypeError. A navigation miss can fall back to home HTML instead of a PDF. This is not a fault in the bundled Android PDF.

**Suggested fix:** Offer an explicit offline download with verified completion, or clearly state when online access is required. Match PDF requests before the navigation fallback and return a meaningful unavailable state.

### B05. Diagram enlargement is pointer-only and focus escapes

bug · medium · Confidence: High

`index.html:1622, 2841`; `build/app.js:77–100`

The chest-drain image was an IMG with tabIndex −1. Only a click opens the viewer. After opening, Tab from Close moved focus outside the dialog. Closing it does not restore focus to an opener.

**Suggested fix:** Use a labelled button for each diagram and a modal dialog with contained focus, Escape, and focus restoration. Verify keyboard and screen-reader operation.

### B06. Printable booklet controls obscure each other on phones

bug · medium · Confidence: High

`build/build.mjs:266–272`; `index.html:42–57, 544`

At 320 px the fixed home link spanned x=20–298 and Print x=133–300 at the same top position, a 165 px overlap. At 360 px the overlap was still 125 px. The controls are outside the horizontally scrolling pages.

**Suggested fix:** Use a single responsive toolbar with wrapping or compact controls. Keep both labels and hit areas separate and clear of the booklet.

### B07. Printable booklet checklists cannot be operated by keyboard

bug · medium · Confidence: High

`index.html:195–199, 3311–3318`; `build/build.mjs:266–272`

The full booklet toggles a CSS class on click only. The focusable checkbox roles and keyboard handlers on the web cards are not included in this separate output.

**Suggested fix:** Use native labelled checkboxes in the shared markup, or reuse the accessible checkbox behaviour without registering a second click handler.

### B08. Searching for debrief hides the debrief

bug · low · Confidence: High

`build/app.js:19–34`; `build/build.mjs:219–223`

Typing “debrief” returned zero visible cards at both test widths. STOP 5 sits in extras, which is hidden for every non-empty search. Searching “STOP 5” returned five other cards, not the debrief.

**Suggested fix:** Index the debrief and other named resources, or leave them visible in a separate resources group and announce result counts.

### B09. Lipid rescue location is an unfilled template

bug · low · Confidence: High

`index.html:2616–2617`

The LAST walkthrough displays “[FILL IN LOCAL LOCATION]” where the reader is meant to find the lipid supply. The actual stock location cannot be inferred from the repository.

**Suggested fix:** For a generic edition, tell the reader to request the local LAST kit and assign a runner. Only display a specific location after local verification.

## Checks and counterchecks

- **Repository and build:** No test script, test files or CI test suite were present. I installed the locked dependencies with lifecycle scripts disabled. I ran the build module with output-only safeguards to redact addresses and skip copying the existing PDF. Its contents and page-pair checks passed: 13 procedure pairs plus WETFLAG, 31 pages. The PDF source-stamp check produced no mismatch warning; the existing PDF has 31 A4 pages. No broken local HTML or image targets were found in the generated pages, checking the existing PDF separately.
- **Browser and offline:** I used local headless Chrome through the locked Playwright dependency, with a simulated Android app user agent at 320 and 360 × 568 CSS px. I inspected both panels, layout, search, keyboard focus and print output. For offline checks I registered the generated worker manually on loopback HTTP because automatic registration requires HTTPS. The server mapped the PDF route to the original repository PDF. With the server stopped the cached booklet and cardioversion page opened, and chest drain opened directly on Action. No live app or production service was used.
- **Arrest and rhythm arithmetic:** 0.1 mL/kg of 1:10,000 equals 10 micrograms/kg. The arrest timing and 1 mg maximum, amiodarone 5 mg/kg after shocks three and five with respective 300/150 mg caps, 1→2→4 J/kg synchronised sequence and refractory external shock escalation agree with [RCUK 2025, Paediatric Life Support](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines). The age-split atropine doses and 25–50 mg/kg magnesium range appear in the [RCUK paediatric arrhythmia algorithm](https://www.resus.org.uk/sites/default/files/2025-10/Paediatric%20arrhythmia%20algorithm%202025.pdf), although the narrative gives different shorthand. I did not count those variations as errors. The algorithm specifies magnesium over 10–15 min and expert involvement before considering amiodarone before shock three; do not confuse that setting with the non-arrest infusion in the [RCUK paediatric emergency drug chart, February 2026](https://www.resus.org.uk/sites/default/files/2026-02/RCUK%20G2025%20PAED%20PET%20Feb%2026%20V3.pdf).
- **Seizures and lipid rescue:** The printed lorazepam 0.1 mg/kg (maximum 4 mg), buccal midazolam 0.3 mg/kg and levetiracetam 40 mg/kg over five minutes fit the [RCUK emergency algorithms, p. 12](https://www.resus.org.uk/sites/default/files/2026-02/RCUK%20Paediatric%20emergency%20algorithms%20and%20resources%20Feb%2026%20V6.pdf). I recalculated all three lipid examples: at 10/20/30 kg the respective boluses are 15/30/45 mL, initial rates 150/300/450 mL/h and cumulative caps 120/240/360 mL. The reduced adrenaline ceiling and repeat-bolus schedule match [Association of Anaesthetists QRH 3-10, v2, Box A](https://ra-uk.org/media/u3bpwtgs/qrh_3-10_local_anaesthetic_toxicity_v2_june_2023.pdf) and [RCUK 2025, Special circumstances](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines).
- **Other cross-checks:** The 5/3-minute breech delay thresholds match [RCOG Green-top 20b, §§6.8 and 7.2](https://efsa.onlinelibrary.wiley.com/doi/full/10.1111/1471-0528.14465); the 10-unit IM and 5-unit IV vaginal-birth oxytocin alternatives appear in [NICE NG235, intrapartum care](https://www.nice.org.uk/guidance/ng235/chapter/Recommendations) (1.10.11–12). Ultrasound wire confirmation and leaving an arterial dilator/line of at least 6 Fr for specialist removal match [Association of Anaesthetists, Safe vascular access 2025, insertion](https://onlinelibrary.wiley.com/doi/full/10.1111/anae.16727). The published primary and emergency fallback retrieval numbers matched [KIDS NTS, emergency contact instructions](https://kids.bwc.nhs.uk/). The post-tonsillectomy 1:10,000 topical adrenaline concentration is described under supervision in [South Thames, post-tonsillectomy bleed, pp. 1, 2, 5](https://stpn.uk/wp-content/uploads/2025/10/STPN-Post-Tonsillectomy-Bleed-Guideline-FINAL.pdf). These checks do not validate adjacent steps.

## Areas not checked or not independently verified

- **Source coverage:** I could not verify every clinical instruction against a current UK source. The public [NICE CKS epistaxis](https://cks.nice.org.uk/topics/epistaxis-nosebleeds/) and [BNFc phenytoin](https://bnfc.nice.org.uk/drugs/phenytoin/) pages returned geographical access notices. No authenticated BNF/BNFc or TOXBASE material was used. I did not find a relevant JBDS pathway for this non-diabetes-specific handbook. Unlisted statements are not an endorsement.
- **Clinical gaps:** I did not establish a UK paediatric standard for every surgical instrument, anatomical distance, incision, suture, internal massage rate, aftercare interval, neonatal tracheal rescue adjunct, chest needle length, pericardial saline volume or pigtail removal threshold. I could not independently confirm the breech Zavanelli fallback, exact adolescent post-hysterotomy uterotonic regimen, every pacing or pad setting, the combined midazolam/fentanyl regimen, LAST-specific midazolam ceilings or the 1–2 mmol/kg bicarbonate instruction. These need specialist and pharmacy review. Numerical thresholds for local escalation, paediatric transfer, debrief and incident reporting were not locally validated.
- **Operational gaps:** No physical Android device or emulator, installed APK, TalkBack session, manufacturer's equipment check, live telephone call, production hosting, real update/cache migration, or native PDF save/open test. I did not clinically validate illustration anatomy, scan every QR code, or proof every printed glyph. Browser print results refer to individual generated web pages, not the supplied PDF.

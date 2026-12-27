(function(){
const Q=(q,o,a,why,w)=>({q,o,a,why,w});
EM.chapter(90,{
intro:String.raw`<p>Six timed mock papers, three for the midterm and three for the final, each worth 100 points and meant to take about 120 minutes. They were written for this site in the style of a typical first-year calculus-based E&amp;M and optics exam. Work through the chapters first, then use these for timed runs. The last two sections, 90.8 and 90.9, collect the derivation and state-and-explain questions for each exam.</p>`,
sections:{
"90.1":{
idea:String.raw`<p>The two written exams are half of your grade, and they test the same few skills again and again: set up an integral or a Gaussian surface, write Kirchhoff or Faraday correctly, and keep track of directions. The mocks here train exactly that under time pressure.</p>`,
body:String.raw`<p>General Physics A part 2 has two written exams. The midterm (week 8) covers chapters 21 to 28: electrostatics, capacitors, DC circuits and magnetic fields. The final (week 16) covers chapters 29 to 37 plus the quantum computing intro: induction, inductance, AC circuits, electromagnetic waves, optics, interference and diffraction, relativity, and qubits. Last year the grade was pre-class 10%, post-class 30%, group discussion 10%, midterm 25% and final 25%.</p>
<h3>What we know about Prof. Yang's course</h3>
<ul><li>Her section is flipped: you watch short videos and do a warm-up before class, class time goes to concept questions that you answer, discuss with your neighbours and answer again, and after class you do group work.</li><li>In 114-2 the grade was pre-class 10%, post-class 30%, group discussion 10%, midterm 25%, final 25%. Her 115-1 part 1 course added 10% for foundation quizzes, so 115-2 may too. Check her 115-2 course page once it's posted.</li><li>Her own exams aren't public. Exams from other sections of this same course lean on derivations ("derive", "show that") and on "state and explain" questions, so practise 90.8 and 90.9 alongside the mock papers.</li><li>The Check quizzes at the end of each section are the closest thing on this site to her in-class concept questions.</li></ul>
<h3>What the papers look like</h3>
<p>This page has six timed mocks (90.2 to 90.7) and two derivation sets: 90.8 for the midterm and 90.9 for the final. No past papers from this professor are public, so the six mocks here are written in the style of typical first-year calculus-based E&amp;M and optics exams, with the conceptual flavour of a flipped course that uses concept questions and peer discussion.</p>
<ul><li>About 100 points in about 120 minutes.</li><li>One or two short conceptual questions: explain, rank, or give a direction. These look like the concept questions from class, but you have to justify your answer in a sentence.</li><li>Eight or nine multi-part calculations, 8 to 14 points each. The parts build on each other, so a wrong part (a) can cost you later parts unless you show your method.</li><li>Partial credit goes to a correct setup: the right Gaussian surface, the right loop equation, the right integral with limits.</li><li>Expect at least one derivation or "state and explain" part, like those in 90.8 and 90.9.</li></ul>
<h3>A time plan for 120 minutes</h3>
<div class="tablewrap"><table class="t"><tr><th>Minutes</th><th>What to do</th></tr>
<tr><td>0 to 5</td><td>Read every question. Mark the ones you can do fast.</td></tr>
<tr><td>5 to 20</td><td>Do the conceptual questions (8 to 16 points). About one minute per point, and write one clear sentence of reasoning for each part.</td></tr>
<tr><td>20 to 105</td><td>Do the calculations, easiest first. That leaves about 85 minutes for about 85 points, so budget one minute per point: a 12 point question gets about 12 minutes. If you pass the budget, write the setup and move on.</td></tr>
<tr><td>105 to 120</td><td>Go back to what you skipped, then check units, signs and directions.</td></tr></table></div>
<h3>How to practise</h3>
<div class="note"><span class="lab">A routine that works</span><ol><li>Finish the chapters first: Learn, the worked examples, and at least the Applied and Challenge problems.</li><li>About ten days before the exam, sit mock A in one go with the timer. No notes beyond the formula sheet you are allowed.</li><li>Mark it with the step by step solutions. For every lost point, write one line saying why: setup, algebra, sign, or not knowing the idea.</li><li>Redo the questions you lost points on two days later, then sit mock B.</li><li>Mark and redo B the same way, then sit mock C as a last full rehearsal.</li><li>Between mocks, write two or three derivations from 90.8 (midterm) or 90.9 (final) from a blank page each day, until you can do every one on the checklist without looking.</li><li>In the last days, redo the conceptual questions out loud, as if explaining to your discussion group.</li></ol></div>
<h3>Where the points are</h3>
<p>For the midterm, the heavy topics are field calculations (integrating over an arc or rod, Gauss's law with nonuniform charge), capacitors with dielectrics, and circuits (Kirchhoff with two loops, RC with a time constant). Each mock midterm puts about 40 points on fields and potential (chapters 21 to 23; 42 in each of A, B and C), 30 to 40 on capacitors and circuits (24 to 26; 40 in A, 32 in B and in C), and about 20 on magnetism (27 and 28: forces on charges and currents, Biot-Savart, Ampere; 18 in A, 26 in B and in C).</p>
<p>For the final, induction, inductance and AC (chapters 29 to 31) take about half of each mock (54 points in A, 44 in B and in C), waves and optics (32 to 36) about a third (28 in A, 36 in B and in C), and relativity and quantum computing the rest (18 in A, 20 in B and in C). Chapter 34 (mirrors and lenses) was not on last year's schedule, so it gets only one short part, in final B and in final C; check this year's syllabus. The quantum part is short but worth easy points if you can multiply a gate by a state.</p>
<h3>Mock midterm A: what each question tests</h3>
<div class="tablewrap"><table class="t examMapTable"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>charge inside a conducting shell (conceptual)</td><td>22.5</td></tr>
<tr><td>Q2</td><td>8</td><td>ranking bulb brightness (conceptual)</td><td>26.1, 25.5</td></tr>
<tr><td>Q3</td><td>12</td><td>field and potential of a charged arc</td><td>21.5, 23.3</td></tr>
<tr><td>Q4</td><td>12</td><td>Gauss's law, cylinder with nonuniform charge</td><td>22.4, 23.3</td></tr>
<tr><td>Q5</td><td>10</td><td>field from a potential function</td><td>23.5</td></tr>
<tr><td>Q6</td><td>12</td><td>capacitor network, then a dielectric</td><td>24.2, 24.4</td></tr>
<tr><td>Q7</td><td>12</td><td>two-loop Kirchhoff circuit, power</td><td>26.2</td></tr>
<tr><td>Q8</td><td>8</td><td>charging an RC circuit</td><td>26.4</td></tr>
<tr><td>Q9</td><td>8</td><td>proton and deuteron in a magnetic field</td><td>27.4, 27.5</td></tr>
<tr><td>Q10</td><td>10</td><td>Biot-Savart, the hairpin wire</td><td>28.1, 28.3, 28.5</td></tr></table></div>
<h3>Mock midterm B: what each question tests</h3>
<div class="tablewrap"><table class="t examMapTable"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>dipole in a field (conceptual)</td><td>21.6</td></tr>
<tr><td>Q2</td><td>8</td><td>magnetic force directions (conceptual)</td><td>27.4, 27.7, 28.3</td></tr>
<tr><td>Q3</td><td>10</td><td>three point charges: force and potential</td><td>21.3, 23.2</td></tr>
<tr><td>Q4</td><td>10</td><td>finite charged rod, then a released proton</td><td>21.5, 23.3</td></tr>
<tr><td>Q5</td><td>14</td><td>insulating sphere inside a conducting shell</td><td>22.4, 22.5, 23.3</td></tr>
<tr><td>Q6</td><td>10</td><td>capacitor with a dielectric slab</td><td>24.4, 24.5</td></tr>
<tr><td>Q7</td><td>8</td><td>resistivity and a heater wire</td><td>25.2, 25.5</td></tr>
<tr><td>Q8</td><td>14</td><td>RC circuit with two resistors</td><td>26.2, 26.4</td></tr>
<tr><td>Q9</td><td>8</td><td>torque on a coil</td><td>27.7</td></tr>
<tr><td>Q10</td><td>10</td><td>Ampere's law in a coaxial cable</td><td>28.6, 28.7</td></tr></table></div>
<h3>Mock midterm C: what each question tests</h3>
<div class="tablewrap"><table class="t examMapTable"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>two capacitors share a dielectric slab (conceptual)</td><td>24.2, 24.3, 24.4</td></tr>
<tr><td>Q2</td><td>8</td><td>a charge at the centre of a square (conceptual)</td><td>21.3, 22.3, 23.2</td></tr>
<tr><td>Q3</td><td>12</td><td>field and potential at the centre of a charged dome</td><td>21.5, 23.3</td></tr>
<tr><td>Q4</td><td>12</td><td>Gauss's law, slab with charge growing toward its faces</td><td>22.4, 23.3</td></tr>
<tr><td>Q5</td><td>10</td><td>two coaxial rings, plus and minus</td><td>21.5, 23.1, 23.3</td></tr>
<tr><td>Q6</td><td>10</td><td>a capacitive fuel gauge</td><td>24.1, 24.4, 24.5</td></tr>
<tr><td>Q7</td><td>14</td><td>resistor bridge with a capacitor, then discharge</td><td>26.2, 26.4</td></tr>
<tr><td>Q8</td><td>8</td><td>proton in parallel electric and magnetic fields</td><td>21.4, 27.4</td></tr>
<tr><td>Q9</td><td>8</td><td>wire bent at a right angle, force on an electron</td><td>27.1, 28.1, 28.3</td></tr>
<tr><td>Q10</td><td>10</td><td>Ampere's law, wire inside a tube with \(J\propto r\)</td><td>28.6, 28.7</td></tr></table></div>
<h3>Mock final A: what each question tests</h3>
<div class="tablewrap"><table class="t examMapTable"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>magnet falling through a loop (conceptual)</td><td>29.3</td></tr>
<tr><td>Q2</td><td>12</td><td>rod on rails pulled by a constant force</td><td>29.4</td></tr>
<tr><td>Q3</td><td>10</td><td>induced electric field, ring current</td><td>29.2, 29.5</td></tr>
<tr><td>Q4</td><td>12</td><td>RL circuit, then LC oscillation</td><td>30.3, 30.4, 30.5</td></tr>
<tr><td>Q5</td><td>12</td><td>series L-R-C at 60 Hz: phase, power, voltages</td><td>31.1, 31.3, 31.4</td></tr>
<tr><td>Q6</td><td>8</td><td>sunlight on a solar sail</td><td>32.3, 32.4</td></tr>
<tr><td>Q7</td><td>10</td><td>glass to water: critical and Brewster angles, polarizers</td><td>33.2, 33.3, 33.5</td></tr>
<tr><td>Q8</td><td>10</td><td>double slit with a single-slit envelope</td><td>35.2, 35.3, 36.2, 36.4</td></tr>
<tr><td>Q9</td><td>10</td><td>trip to a star, Doppler shift</td><td>37.3, 37.4, 37.6</td></tr>
<tr><td>Q10</td><td>8</td><td>one qubit: measurement and gates</td><td>38.1, 38.2, 38.3</td></tr></table></div>
<h3>Mock final B: what each question tests</h3>
<div class="tablewrap"><table class="t examMapTable"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>changing a double slit, half-covered lens (conceptual)</td><td>35.2, 36.2, 34.4</td></tr>
<tr><td>Q2</td><td>8</td><td>making a Bell state (conceptual)</td><td>38.4, 38.5</td></tr>
<tr><td>Q3</td><td>10</td><td>AC generator</td><td>29.2</td></tr>
<tr><td>Q4</td><td>10</td><td>displacement current in a charging capacitor</td><td>29.7</td></tr>
<tr><td>Q5</td><td>12</td><td>mutual and self-inductance of a solenoid</td><td>30.1, 30.2, 30.3</td></tr>
<tr><td>Q6</td><td>12</td><td>resonance, then a transformer</td><td>31.5, 31.6</td></tr>
<tr><td>Q7</td><td>8</td><td>radio waves: intensity, fields, standing waves</td><td>32.3, 32.4, 32.5</td></tr>
<tr><td>Q8</td><td>10</td><td>thin oil film and a coating</td><td>35.4</td></tr>
<tr><td>Q9</td><td>10</td><td>grating and the sodium doublet</td><td>36.5</td></tr>
<tr><td>Q10</td><td>12</td><td>Lorentz transformation, relativistic energy</td><td>37.5, 37.7, 37.8</td></tr></table></div>
<h3>Mock final C: what each question tests</h3>
<div class="tablewrap"><table class="t examMapTable"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>light into water, a black film, a narrower slit, a lens under water (conceptual)</td><td>33.2, 35.4, 36.2, 34.4</td></tr>
<tr><td>Q2</td><td>8</td><td>two bulbs and an inductor (conceptual)</td><td>30.2, 30.4</td></tr>
<tr><td>Q3</td><td>12</td><td>rod on V-shaped rails</td><td>29.3, 29.4</td></tr>
<tr><td>Q4</td><td>12</td><td>inductance of a toroid, then switching it on</td><td>30.2, 30.3, 30.4</td></tr>
<tr><td>Q5</td><td>12</td><td>measuring a coil with an AC voltmeter: phase, power, resonance</td><td>31.3, 31.4, 31.5</td></tr>
<tr><td>Q6</td><td>10</td><td>a laser beam: fields, intensity, force on a tilted mirror</td><td>32.3, 32.4</td></tr>
<tr><td>Q7</td><td>10</td><td>slit, pinhole, and resolving two LEDs</td><td>36.2, 36.7</td></tr>
<tr><td>Q8</td><td>8</td><td>double slit with two colours</td><td>35.2</td></tr>
<tr><td>Q9</td><td>12</td><td>probe fired from a fast ship: speed, length, energy, Doppler</td><td>37.4, 37.5, 37.6, 37.8</td></tr>
<tr><td>Q10</td><td>8</td><td>a qubit on the Bloch sphere: gates, phase, entanglement</td><td>38.1, 38.2, 38.3, 38.4</td></tr></table></div>
<h3>Book problems week by week</h3>
<p>Every section's Problems tab ends with a Book practice slide that lists the exact exercise numbers for that section. Here is the whole term in one table (Young &amp; Freedman 15e).</p>
<p>Worked solutions to about nine of these per chapter are on <a href="https://claude.ai/artifact/PBEwsjK5UbCrUABuyTpiDa" target="_blank" rel="noopener">your private solutions page</a>. It opens only when you're signed in to Claude.</p>
<div class="tablewrap"><table class="t"><tr><th>Week</th><th>Ch</th><th>Exercises</th><th>Problems</th><th>Challenge</th></tr><tr><td>1</td><td>21</td><td>21.1–21.56</td><td>21.57–21.92</td><td>21.93–21.97</td></tr><tr><td>2</td><td>22</td><td>22.1–22.28</td><td>22.29–22.60</td><td>22.61–22.62</td></tr><tr><td>3</td><td>23</td><td>23.1–23.45</td><td>23.46–23.79</td><td>23.80–23.83</td></tr><tr><td>4</td><td>24</td><td>24.1–24.44</td><td>24.45–24.69</td><td>24.70–24.72</td></tr><tr><td>5</td><td>25</td><td>25.1–25.49</td><td>25.50–25.76</td><td>25.77–25.78</td></tr><tr><td>6</td><td>26</td><td>26.1–26.52</td><td>26.53–26.80</td><td>26.81–26.85</td></tr><tr><td>7</td><td>27</td><td>27.1–27.46</td><td>27.47–27.78</td><td>27.79–27.82</td></tr><tr><td>8</td><td>28</td><td>28.1–28.48</td><td>28.49–28.75</td><td>28.76–28.80</td></tr><tr><td>9</td><td>29</td><td>29.1–29.42</td><td>29.43–29.66</td><td>29.67–29.70</td></tr><tr><td>10</td><td>30</td><td>30.1–30.40</td><td>30.41–30.68</td><td>30.69–30.71</td></tr><tr><td>11</td><td>31</td><td>31.1–31.36</td><td>31.37–31.65</td><td>31.66–31.68</td></tr><tr><td>12</td><td>32</td><td>32.1–32.29</td><td>32.30–32.49</td><td>32.50–32.53</td></tr><tr><td>13</td><td>33</td><td>33.1–33.35</td><td>33.36–33.58</td><td>33.59–33.61</td></tr><tr><td>not on last year's schedule</td><td>34</td><td>34.1–34.65</td><td>34.66–34.103</td><td>34.104–34.107</td></tr><tr><td>14</td><td>35</td><td>35.1–35.31</td><td>35.32–35.53</td><td>35.54–35.56</td></tr><tr><td>14</td><td>36</td><td>36.1–36.44</td><td>36.45–36.64</td><td>36.65–36.68</td></tr><tr><td>15</td><td>37</td><td>37.1–37.39</td><td>37.40–37.66</td><td>37.67–37.70</td></tr></table></div>
<p>Week 16 (quantum computing) isn't in the book, so its practice is all on this site.</p>`,
check:[
Q(String.raw`You have 120 minutes for 100 points. You spend 5 minutes reading and keep 15 minutes at the end for checking. Roughly how long should a 12 point calculation get?`,["about 12 minutes","about 5 minutes","about 30 minutes","as long as it takes"],0,String.raw`That leaves 100 working minutes for 100 points, so one minute per point: about 12 minutes. If you go far over, write the setup and move on.`,[null,"That's under half a minute per point; a multi-part calculation needs more.","Three questions like that would use most of the exam.","Without a budget, one hard question can eat the time for three easier ones."]),
Q(String.raw`Using last year's weights, what share of the grade comes from the two written exams together?`,["50%","25%","30%","100%"],0,String.raw`Midterm 25% plus final 25%. The other half is pre-class (10%), post-class (30%) and group discussion (10%).`,[null,"That's one exam only.","That's the post-class work.","Half the grade is coursework done during the term."]),
Q(String.raw`Twenty minutes in, you're stuck on part (b) of a Kirchhoff question. The best move is`,["write the loop and junction equations you'd use, then move on","leave the whole question blank","guess a number for (b) with no working","start the question again from scratch"],0,String.raw`The setup earns method marks, and later parts can often be done using a symbol for the missing result.`,[null,"A blank earns nothing, even for parts you could do.","A bare number earns little and can't get partial credit.","That spends more time on the question that's already over budget."]),
Q(String.raw`Which topic is on the final but not on the midterm?`,["Faraday's law and induced emf","Gauss's law","Kirchhoff's rules","the Biot-Savart law"],0,String.raw`Induction starts the second half (chapter 29). The final covers chapters 29 to 37 and quantum computing.`,[null,"Gauss's law is chapter 22, on the midterm.","Kirchhoff's rules are chapter 26, on the midterm.","Biot-Savart is chapter 28, the last midterm chapter."])
]},

"90.2":{
idea:String.raw`<p>A full mock midterm covering chapters 21 to 28, written for this site. Ten questions, 100 points, 120 minutes. Do it in one sitting with the timer, then mark it with the solutions.</p>`,
body:String.raw`<p>Mock midterm A: two conceptual questions, then eight calculations from charged arcs to the hairpin wire. 100 points.</p>
<div class="w" data-w="timer" data-o='{"k":"mid-a","min":120,"title":"Timer for mock midterm A"}'></div>
<p>Start the timer, then press Continue to go to the questions. The timer keeps running while you work.</p>
<h3>The questions</h3>
<div class="tablewrap"><table class="t qtab"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>charge inside a conducting shell (conceptual)</td><td>22.5</td></tr>
<tr><td>Q2</td><td>8</td><td>ranking bulb brightness (conceptual)</td><td>26.1, 25.5</td></tr>
<tr><td>Q3</td><td>12</td><td>field and potential of a charged arc</td><td>21.5, 23.3</td></tr>
<tr><td>Q4</td><td>12</td><td>Gauss's law, cylinder with nonuniform charge</td><td>22.4, 23.3</td></tr>
<tr><td>Q5</td><td>10</td><td>field from a potential function</td><td>23.5</td></tr>
<tr><td>Q6</td><td>12</td><td>capacitor network, then a dielectric</td><td>24.2, 24.4</td></tr>
<tr><td>Q7</td><td>12</td><td>two-loop Kirchhoff circuit, power</td><td>26.2</td></tr>
<tr><td>Q8</td><td>8</td><td>charging an RC circuit</td><td>26.4</td></tr>
<tr><td>Q9</td><td>8</td><td>proton and deuteron in a magnetic field</td><td>27.4, 27.5</td></tr>
<tr><td>Q10</td><td>10</td><td>Biot-Savart, the hairpin wire</td><td>28.1, 28.3, 28.5</td></tr></table></div>
<h3>After the timer stops</h3>
<p>Mark each question with the step by step solutions. Give yourself the points for a part only if your method and your number both match; give half if the setup is right but the arithmetic slips. For every lost point, write one line saying why (setup, sign or direction, algebra, or not knowing the idea), then redo that question two days later without looking.</p>`,
ptitle:"Paper",
problems:[
{ref:"Mock midterm A · Q1",title:"A charge inside a conducting shell",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A neutral conducting spherical shell has inner radius \(a\) and outer radius \(b\). A point charge \(+q\) sits inside the cavity, off-centre. Answer each part with a short reason.</p>
<figure class="figure"><svg viewBox="0 0 300 200" role="img" aria-label="A thick spherical shell with a positive point charge off-centre in its cavity">
<path class="zl" fill-rule="evenodd" d="M70,100 a80,80 0 1,0 160,0 a80,80 0 1,0 -160,0 Z M95,100 a55,55 0 1,0 110,0 a55,55 0 1,0 -110,0 Z"/>
<circle class="wrf" cx="178" cy="84" r="8"/><text x="174" y="88">+</text><text x="146" y="74">+q</text>
<line class="m" x1="150" y1="100" x2="111" y2="139"/><text x="116" y="128">a</text>
<line class="m" x1="150" y1="100" x2="230" y2="100"/><text x="236" y="94">b</text>
<circle class="af" cx="150" cy="100" r="2"/></svg><figcaption>Cross-section: the shaded ring is the conductor; the charge is not at the centre.</figcaption></figure>
<ol class="parts"><li>(2 points) What total charge sits on the inner surface, and on the outer surface?</li><li>(2 points) Is the charge on the inner surface spread uniformly? Is the charge on the outer surface spread uniformly?</li><li>(2 points) Describe the electric field outside the shell (\(r\gt b\)): its magnitude and the point it seems to come from.</li><li>(2 points) The outer surface is now connected to the ground. What changes outside the shell?</li></ol>`,
steps:[String.raw`<p><b>(a) Use a Gaussian surface inside the metal.</b> Inside the conductor \(\vec E=0\), so the flux through a sphere drawn within the metal is zero and the enclosed charge must be zero. It encloses \(+q\), so the inner surface carries \(-q\). The shell is neutral, so the outer surface carries \(+q\).</p>`,
String.raw`<p><b>(b) Inner surface follows the charge, outer surface doesn't.</b> The inner charge \(-q\) crowds toward the nearby \(+q\) (denser on the near side), arranged so that its field cancels the point charge's field everywhere in the metal. The metal shields the outside from that detail, so the outer \(+q\) spreads uniformly, just as it would on an isolated sphere.</p>`,
String.raw`<p><b>(c) Outside sees only the uniform outer layer.</b> Outside, \(E=\dfrac{kq}{r^2}\), radially outward from the centre of the shell, not from the point charge. Where the charge sits in the cavity makes no difference outside.</p>`,
String.raw`<p><b>(d) Grounding drains the outer layer.</b> Grounding lets the outer \(+q\) flow away (electrons come up from the ground). The inner \(-q\) stays, held by the point charge. Now the outer surface is bare and the conductor sits at \(V=0\), the same as infinity. The region outside has no charge in it and \(V=0\) on both of its boundaries, so \(V=0\) everywhere outside and \(\vec E=0\) there. (Gauss agrees: any sphere outside encloses \(q-q=0\).)</p>`],
ans:String.raw`(a) inner \(-q\), outer \(+q\); (b) inner: no, denser near the charge; outer: yes, uniform; (c) \(E=kq/r^2\), radial from the shell's centre; (d) the outer charge drains away and \(E=0\) outside`},

{ref:"Mock midterm A · Q2",title:"Ranking bulbs",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>Three identical bulbs (each of resistance \(R\), treated as constant) are connected to an ideal battery of emf \(\mathcal E\): bulb A in series with the parallel pair B and C.</p>
<figure class="figure"><svg viewBox="0 0 340 190" role="img" aria-label="Battery in series with bulb A, then bulbs B and C in parallel">
<polyline class="s" points="40,95 40,40 138,40"/><polyline class="s" points="162,40 300,40 300,88"/><line class="s" x1="230" y1="40" x2="230" y2="88"/>
<line class="s" x1="230" y1="112" x2="230" y2="160"/><line class="s" x1="300" y1="112" x2="300" y2="160"/><polyline class="s" points="300,160 40,160 40,105"/>
<line class="s" x1="25" y1="95" x2="55" y2="95"/><line class="s" x1="32" y1="105" x2="48" y2="105"/><text x="60" y="92">+</text><text x="62" y="112">&#8496;</text>
<circle class="s" cx="150" cy="40" r="12"/><line class="s" x1="141.5" y1="31.5" x2="158.5" y2="48.5"/><line class="s" x1="141.5" y1="48.5" x2="158.5" y2="31.5"/><text x="144" y="70">A</text>
<circle class="s" cx="230" cy="100" r="12"/><line class="s" x1="221.5" y1="91.5" x2="238.5" y2="108.5"/><line class="s" x1="221.5" y1="108.5" x2="238.5" y2="91.5"/><text x="206" y="104">B</text>
<circle class="s" cx="300" cy="100" r="12"/><line class="s" x1="291.5" y1="91.5" x2="308.5" y2="108.5"/><line class="s" x1="291.5" y1="108.5" x2="308.5" y2="91.5"/><text x="316" y="104">C</text>
</svg><figcaption>Bulb A carries the whole current; B and C share it.</figcaption></figure>
<ol class="parts"><li>(2 points) Rank the bulbs by brightness.</li><li>(2 points) Bulb C is unscrewed. Does A get brighter, dimmer, or stay the same? What about B?</li><li>(2 points) Does the total power delivered by the battery go up or down when C is removed? By what factor?</li><li>(2 points) With all three bulbs back in, a wire with zero resistance is connected across bulb B. What happens to each bulb?</li></ol>`,
steps:[String.raw`<p><b>(a) Find the currents.</b> B and C in parallel give \(R/2\), so the total is \(\tfrac32R\) and \(I=\dfrac{2\mathcal E}{3R}\). A carries \(I\), and B and C each carry \(I/2\). Brightness is power \(I^2R\): \(P_A=\dfrac{4\mathcal E^2}{9R}\), \(P_B=P_C=\dfrac{\mathcal E^2}{9R}\). So A is brightest, and B and C are equal and dimmer.</p>`,
String.raw`<p><b>(b) Remove C.</b> Now A and B are in series: \(I=\dfrac{\mathcal E}{2R}\), so \(P_A=P_B=\dfrac{\mathcal E^2}{4R}\). A drops from \(0.444\) to \(0.250\) (in units of \(\mathcal E^2/R\)): dimmer. B rises from \(0.111\) to \(0.250\): brighter. B gets more because it no longer shares the current and its voltage rises from \(\mathcal E/3\) to \(\mathcal E/2\).</p>`,
String.raw`<p><b>(c) Total power.</b> \(P=\mathcal E^2/R_{\text{tot}}\). Before: \(\dfrac{\mathcal E^2}{1.5R}=0.667\,\mathcal E^2/R\). After: \(\dfrac{\mathcal E^2}{2R}=0.500\,\mathcal E^2/R\). It goes down by a factor of \(0.75\): removing a parallel path raises the total resistance.</p>`,
String.raw`<p><b>(d) Short across B.</b> The wire is across the parallel pair, so it shorts both B and C: they go out. A now has the full \(\mathcal E\) across it, so \(P_A=\mathcal E^2/R\), brighter than in any earlier case.</p>`],
ans:String.raw`(a) A brightest, B = C; (b) A dimmer, B brighter; (c) down, by a factor of 0.75 (from \(\tfrac23\) to \(\tfrac12\) of \(\mathcal E^2/R\)); (d) B and C go out, A gets brighter (\(\mathcal E^2/R\))`},

{ref:"Mock midterm A · Q3",title:"A charged quarter circle",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A thin plastic rod bent into a quarter circle of radius \(R=0.200\,\text{m}\) lies in the first quadrant, centred on the origin O, from the positive \(x\)-axis to the positive \(y\)-axis. It carries charge \(Q=+6.00\,\text{nC}\) spread uniformly.</p>
<figure class="figure"><svg viewBox="0 0 240 200" role="img" aria-label="Quarter circle arc of charge in the first quadrant centred on the origin">
<line class="s" x1="30" y1="170" x2="215" y2="170"/><path class="af" d="M220,170 l-8,-4 v8 z"/><text x="208" y="188">x</text>
<line class="s" x1="60" y1="190" x2="60" y2="20"/><path class="af" d="M60,15 l-4,8 h8 z"/><text x="44" y="22">y</text>
<path class="a" d="M180,170 A120,120 0 0,0 60,50"/>
<text x="168" y="118">+</text><text x="140" y="83">+</text><text x="100" y="62">+</text><text x="174" y="146">+</text>
<line class="m" x1="60" y1="170" x2="145" y2="85"/><text x="96" y="124">R</text>
<circle class="af" cx="60" cy="170" r="3"/><text x="44" y="186">O</text><text x="150" y="40">Q on the arc</text></svg><figcaption>The arc runs from (R, 0) to (0, R).</figcaption></figure>
<ol class="parts"><li>(6 points) Find the electric field at O: its components and its magnitude.</li><li>(3 points) Find the electric potential at O (zero at infinity).</li><li>(3 points) A point charge \(q=-2.00\,\text{nC}\) is brought from far away to O. How much work does the external agent do, and what force (magnitude and direction) acts on \(q\) once it is at O?</li></ol>`,
steps:[String.raw`<p><b>(a) Set up a charge element.</b> The linear density is \(\lambda=\dfrac{Q}{\pi R/2}=\dfrac{6.00\times10^{-9}}{0.3142}=1.91\times10^{-8}\,\text{C/m}\). The element at angle \(\theta\) has \(dq=\lambda R\,d\theta\), sits at distance \(R\), and pushes a positive test charge at O away from itself, toward \(-(\cos\theta,\sin\theta)\).</p>`,
String.raw`<p><b>(a) Integrate each component.</b>
\[\begin{aligned}E_x&=-\int_0^{\pi/2}\frac{k\lambda R\,d\theta}{R^2}\cos\theta=-\frac{k\lambda}{R}\\ E_y&=-\frac{k\lambda}{R}\int_0^{\pi/2}\sin\theta\,d\theta=-\frac{k\lambda}{R}\end{aligned}\]
Numerically \(\dfrac{k\lambda}{R}=\dfrac{2kQ}{\pi R^2}=\dfrac{2(8.99\times10^9)(6.00\times10^{-9})}{\pi(0.200)^2}=858\,\text{N/C}\).</p>`,
String.raw`<p><b>(a) Magnitude and direction.</b> \(E=\sqrt2\,(858)=1.21\times10^3\,\text{N/C}\), pointing at \(225^\circ\), that is, from O away from the middle of the arc (down and to the left). Check by symmetry: the arc is symmetric about the line \(y=x\), so \(\vec E\) must lie along it.</p>`,
String.raw`<p><b>(b) Potential is a scalar sum.</b> Every bit of charge is at the same distance \(R\), so no integral is really needed: \(V=\dfrac{kQ}{R}=\dfrac{(8.99\times10^9)(6.00\times10^{-9})}{0.200}=270\,\text{V}\).</p>`,
String.raw`<p><b>(c) Work and force.</b> The external agent does \(W=qV=(-2.00\times10^{-9})(269.7)=-5.39\times10^{-7}\,\text{J}\): negative, because the arc attracts the negative charge and the agent has to hold it back. The force is \(F=|q|E=(2.00\times10^{-9})(1214)=2.43\times10^{-6}\,\text{N}\). For a negative charge it points opposite to \(\vec E\), toward the arc, along \(45^\circ\).</p>`],
ans:String.raw`(a) \(E_x=E_y=-858\,\text{N/C}\), \(E=1.21\times10^3\,\text{N/C}\) at \(225^\circ\); (b) \(V=270\,\text{V}\); (c) \(W=-5.39\times10^{-7}\,\text{J}\), \(F=2.43\times10^{-6}\,\text{N}\) at \(45^\circ\), toward the arc`},

{ref:"Mock midterm A · Q4",title:"A cylinder with charge growing outward",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A very long solid insulating cylinder of radius \(R=3.00\,\text{cm}\) has volume charge density that grows with distance from its axis: \(\rho(r)=\rho_0\,r/R\) for \(r\le R\), with \(\rho_0=5.00\,\mu\text{C/m}^3\). Use \(\epsilon_0=8.85\times10^{-12}\,\text{C}^2/(\text{N}\cdot\text{m}^2)\).</p>
<ol class="parts"><li>(4 points) Use Gauss's law to find \(E(r)\) inside the cylinder.</li><li>(2 points) Find \(E(r)\) outside, and the charge per unit length \(\lambda\).</li><li>(3 points) Evaluate \(E\) at \(r=1.50\,\text{cm}\) and at \(r=6.00\,\text{cm}\).</li><li>(3 points) Find the potential difference \(V(0)-V(R)\) between the axis and the surface.</li></ol>`,
steps:[String.raw`<p><b>(a) Choose a coaxial Gaussian cylinder.</b> Take radius \(r\lt R\) and length \(L\). By symmetry \(\vec E\) is radial and the same all round, so the flux is \(E(2\pi rL)\); the end caps give nothing.</p>`,
String.raw`<p><b>(a) Enclosed charge needs an integral.</b> The density changes with radius, so add thin shells of volume \(2\pi r'L\,dr'\):
\[q_{\text{enc}}=\int_0^r\rho_0\frac{r'}{R}\,2\pi r'L\,dr'=\frac{2\pi L\rho_0r^3}{3R}\]
Then \(E\,2\pi rL=\dfrac{q_{\text{enc}}}{\epsilon_0}\) gives \(E=\dfrac{\rho_0r^2}{3\epsilon_0R}\), growing as \(r^2\).</p>`,
String.raw`<p><b>(b) Outside.</b> All the charge is enclosed: \(\lambda=\dfrac{2\pi\rho_0R^2}{3}=\dfrac{2\pi(5.00\times10^{-6})(0.0300)^2}{3}=9.42\times10^{-9}\,\text{C/m}\), and \(E=\dfrac{\lambda}{2\pi\epsilon_0r}=\dfrac{\rho_0R^2}{3\epsilon_0r}\). The two formulas agree at \(r=R\), as they must.</p>`,
String.raw`<p><b>(c) Numbers.</b>
\[\begin{aligned}E(1.50\,\text{cm})&=\frac{(5.00\times10^{-6})(0.0150)^2}{3(8.85\times10^{-12})(0.0300)}=1.41\times10^3\,\text{N/C}\\ E(6.00\,\text{cm})&=\frac{(5.00\times10^{-6})(0.0300)^2}{3(8.85\times10^{-12})(0.0600)}=2.82\times10^3\,\text{N/C}\end{aligned}\]
Both point radially outward.</p>`,
String.raw`<p><b>(d) Integrate the field from axis to surface.</b>
\[V(0)-V(R)=\int_0^R E\,dr=\frac{\rho_0}{3\epsilon_0R}\cdot\frac{R^3}{3}=\frac{\rho_0R^2}{9\epsilon_0}=56.5\,\text{V}\]
The axis is at the higher potential, as expected for positive charge.</p>`],
ans:String.raw`(a) \(E=\rho_0r^2/(3\epsilon_0R)\); (b) \(E=\rho_0R^2/(3\epsilon_0r)\), \(\lambda=9.42\times10^{-9}\,\text{C/m}\); (c) \(1.41\times10^3\,\text{N/C}\) and \(2.82\times10^3\,\text{N/C}\), outward; (d) \(56.5\,\text{V}\)`},

{ref:"Mock midterm A · Q5",title:"Field from a potential",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>In a region of space the electric potential is \(V(x,y,z)=\alpha x^2y-\beta z^2\), with \(\alpha=4.00\,\text{V/m}^3\), \(\beta=6.00\,\text{V/m}^2\) and coordinates in metres.</p>
<ol class="parts"><li>(4 points) Find the components of \(\vec E(x,y,z)\).</li><li>(2 points) Find \(\vec E\) and its magnitude at \(P=(1.00,\,2.00,\,0.500)\,\text{m}\).</li><li>(2 points) A charge \(q=+3.00\,\mu\text{C}\) moves from \(P\) to the origin. How much work does the electric field do on it?</li><li>(2 points) Find the magnitude of the electric force on \(q\) at \(P\). In which direction should \(q\) start moving to lose potential energy fastest?</li></ol>`,
steps:[String.raw`<p><b>(a) Take minus the gradient.</b> \(\vec E=-\nabla V\):
\[E_x=-\frac{\partial V}{\partial x}=-2\alpha xy,\quad E_y=-\alpha x^2,\quad E_z=+2\beta z\]</p>`,
String.raw`<p><b>(b) Plug in P.</b> \(E_x=-2(4.00)(1.00)(2.00)=-16.0\,\text{V/m}\), \(E_y=-4.00\,\text{V/m}\), \(E_z=2(6.00)(0.500)=6.00\,\text{V/m}\). Magnitude \(\sqrt{16.0^2+4.00^2+6.00^2}=\sqrt{308}=17.5\,\text{V/m}\).</p>`,
String.raw`<p><b>(c) Work from potential difference.</b> \(V(P)=4.00(1)(2)-6.00(0.25)=6.50\,\text{V}\) and \(V(0)=0\). The field does \(W=q\,[V(P)-V(0)]=(3.00\times10^{-6})(6.50)=1.95\times10^{-5}\,\text{J}\). No path is needed: the electrostatic field is conservative.</p>`,
String.raw`<p><b>(d) Force and steepest descent.</b> \(F=qE=(3.00\times10^{-6})\sqrt{308}=5.26\times10^{-5}\,\text{N}\). A positive charge loses potential energy fastest moving along \(\vec E\), the direction in which \(V\) falls fastest: along \((-16.0,\,-4.00,\,6.00)\), normalised, \((-0.912,\,-0.228,\,0.342)\).</p>`],
ans:String.raw`(a) \(\vec E=(-2\alpha xy,\,-\alpha x^2,\,2\beta z)\); (b) \((-16.0,\,-4.00,\,6.00)\,\text{V/m}\), \(17.5\,\text{V/m}\); (c) \(1.95\times10^{-5}\,\text{J}\); (d) \(5.26\times10^{-5}\,\text{N}\), along \(\vec E\)`},

{ref:"Mock midterm A · Q6",title:"Three capacitors, then a dielectric",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>\(C_1=6.00\,\mu\text{F}\) and \(C_2=3.00\,\mu\text{F}\) are in series, and that pair is in parallel with \(C_3=4.00\,\mu\text{F}\). The combination is connected to a \(12.0\,\text{V}\) battery.</p>
<figure class="figure"><svg viewBox="0 0 340 190" role="img" aria-label="C1 and C2 in series on the top branch, C3 on a parallel branch, battery on the bottom wire">
<line class="s" x1="80" y1="40" x2="126" y2="40"/><line class="s" x1="126" y1="26" x2="126" y2="54"/><line class="s" x1="134" y1="26" x2="134" y2="54"/><line class="s" x1="134" y1="40" x2="206" y2="40"/><line class="s" x1="206" y1="26" x2="206" y2="54"/><line class="s" x1="214" y1="26" x2="214" y2="54"/><line class="s" x1="214" y1="40" x2="280" y2="40"/>
<text x="118" y="20">C1</text><text x="198" y="20">C2</text>
<line class="s" x1="80" y1="110" x2="176" y2="110"/><line class="s" x1="176" y1="96" x2="176" y2="124"/><line class="s" x1="184" y1="96" x2="184" y2="124"/><line class="s" x1="184" y1="110" x2="280" y2="110"/><text x="170" y="90">C3</text>
<line class="s" x1="80" y1="40" x2="80" y2="110"/><line class="s" x1="280" y1="40" x2="280" y2="110"/>
<polyline class="s" points="80,110 80,165 176,165"/><polyline class="s" points="184,165 280,165 280,110"/>
<line class="s" x1="176" y1="150" x2="176" y2="180"/><line class="s" x1="184" y1="157" x2="184" y2="173"/><text x="160" y="148">+</text><text x="198" y="186">12.0 V</text>
<circle class="af" cx="80" cy="110" r="3"/><circle class="af" cx="280" cy="110" r="3"/></svg><figcaption>The top branch (C1, C2 in series) and C3 share the same two nodes.</figcaption></figure>
<ol class="parts"><li>(3 points) Find the equivalent capacitance.</li><li>(4 points) Find the charge on and the voltage across each capacitor.</li><li>(2 points) Find the total stored energy.</li><li>(3 points) The battery is disconnected. Then a dielectric with \(\kappa=3.00\) is slid in to fill \(C_3\) completely. Find the new voltage across the network and the new stored energy. Where did the missing energy go?</li></ol>`,
steps:[String.raw`<p><b>(a) Series first, then parallel.</b> \(C_{12}=\left(\dfrac1{6.00}+\dfrac1{3.00}\right)^{-1}=2.00\,\mu\text{F}\). Then \(C_{\text{eq}}=C_{12}+C_3=6.00\,\mu\text{F}\).</p>`,
String.raw`<p><b>(b) Same charge in series, same voltage in parallel.</b> Both branches have \(12.0\,\text{V}\). Series branch: \(Q_1=Q_2=C_{12}V=24.0\,\mu\text{C}\), so \(V_1=24.0/6.00=4.00\,\text{V}\) and \(V_2=24.0/3.00=8.00\,\text{V}\) (they add to 12.0 V). Then \(Q_3=C_3V=48.0\,\mu\text{C}\), \(V_3=12.0\,\text{V}\).</p>`,
String.raw`<p><b>(c) Energy.</b> \(U=\tfrac12C_{\text{eq}}V^2=\tfrac12(6.00\times10^{-6})(12.0)^2=4.32\times10^{-4}\,\text{J}\).</p>`,
String.raw`<p><b>(d) Charge is now fixed.</b> With the battery gone, the total charge \(Q=72.0\,\mu\text{C}\) stays on the network. \(C_3\) becomes \(12.0\,\mu\text{F}\), so \(C_{\text{eq}}'=14.0\,\mu\text{F}\) and \(V'=\dfrac{72.0}{14.0}=5.14\,\text{V}\). Energy \(U'=\dfrac{Q^2}{2C'_{\text{eq}}}=\dfrac{(72.0\times10^{-6})^2}{2(14.0\times10^{-6})}=1.85\times10^{-4}\,\text{J}\).</p>`,
String.raw`<p><b>(d) Where the energy went.</b> The energy fell by \(2.47\times10^{-4}\,\text{J}\). The fringe field pulls the dielectric into the capacitor, so the field does positive work on the slab; that work is the missing energy (it goes into the slab's kinetic energy, or into whatever holds it back). Charge also flows from the \(C_1\)–\(C_2\) branch onto \(C_3\) until both branches have \(5.14\,\text{V}\).</p>`],
ans:String.raw`(a) \(6.00\,\mu\text{F}\); (b) \(Q_1=Q_2=24.0\,\mu\text{C}\), \(V_1=4.00\,\text{V}\), \(V_2=8.00\,\text{V}\); \(Q_3=48.0\,\mu\text{C}\), \(V_3=12.0\,\text{V}\); (c) \(4.32\times10^{-4}\,\text{J}\); (d) \(5.14\,\text{V}\), \(1.85\times10^{-4}\,\text{J}\); the field did work pulling the slab in`},

{ref:"Mock midterm A · Q7",title:"Two batteries, three branches",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>In the circuit below, \(\mathcal E_1=12.0\,\text{V}\), \(\mathcal E_2=6.00\,\text{V}\), \(R_1=2.00\,\Omega\), \(R_2=4.00\,\Omega\), \(R_3=6.00\,\Omega\). Both batteries are ideal, with their positive terminals toward the top wire.</p>
<figure class="figure"><svg viewBox="0 0 360 200" role="img" aria-label="Three vertical branches between a top and bottom wire: battery 1 with R1, R2 alone, battery 2 with R3">
<line class="s" x1="60" y1="30" x2="300" y2="30"/><line class="s" x1="60" y1="170" x2="300" y2="170"/>
<line class="s" x1="60" y1="30" x2="60" y2="70"/><line class="s" x1="45" y1="70" x2="75" y2="70"/><line class="s" x1="52" y1="78" x2="68" y2="78"/><text x="80" y="72">+</text><text x="80" y="88">&#8496;1</text>
<polyline class="s" points="60,78 60,112 52,116 68,122 52,128 68,134 52,140 60,144 60,170"/><text x="74" y="134">R1</text>
<polyline class="s" points="180,30 180,82 172,86 188,92 172,98 188,104 172,110 180,114 180,170"/><text x="194" y="104">R2</text>
<line class="s" x1="300" y1="30" x2="300" y2="70"/><line class="s" x1="285" y1="70" x2="315" y2="70"/><line class="s" x1="292" y1="78" x2="308" y2="78"/><text x="320" y="72">+</text><text x="320" y="88">&#8496;2</text>
<polyline class="s" points="300,78 300,112 292,116 308,122 292,128 308,134 292,140 300,144 300,170"/><text x="314" y="134">R3</text>
<circle class="af" cx="180" cy="30" r="3"/><text x="176" y="22">a</text><circle class="af" cx="180" cy="170" r="3"/><text x="176" y="188">b</text></svg><figcaption>Node a is the top wire, node b the bottom wire.</figcaption></figure>
<ol class="parts"><li>(6 points) Find the current in each branch, with its direction.</li><li>(3 points) Find \(V_a-V_b\).</li><li>(3 points) Find the power of each battery, and say whether it delivers or absorbs energy. Check energy conservation.</li></ol>`,
steps:[String.raw`<p><b>(a) Pick unknowns.</b> Let \(V=V_a-V_b\). Call \(I_1\) the current up the left branch, \(I_3\) the current up the right branch and \(I_2\) the current down the middle. Walking up each outer branch from b: \(V=\mathcal E_1-I_1R_1\) and \(V=\mathcal E_2-I_3R_3\); down the middle, \(V=I_2R_2\).</p>`,
String.raw`<p><b>(a) Junction rule at a.</b> \(I_1+I_3=I_2\):
\[\frac{12.0-V}{2.00}+\frac{6.00-V}{6.00}=\frac{V}{4.00}\]
Multiply by 12: \(72-6V+12-2V=3V\), so \(V=\dfrac{84}{11}=7.64\,\text{V}\).</p>`,
String.raw`<p><b>(a) The currents.</b> \(I_1=\dfrac{12.0-7.64}{2.00}=2.18\,\text{A}\) (up the left branch), \(I_2=\dfrac{7.64}{4.00}=1.91\,\text{A}\) (down the middle), \(I_3=\dfrac{6.00-7.64}{6.00}=-0.273\,\text{A}\). The minus sign means the right-branch current actually flows down, \(0.273\,\text{A}\), into the positive terminal of \(\mathcal E_2\). Check: \(2.18=1.91+0.273\).</p>`,
String.raw`<p><b>(b) Potential difference.</b> \(V_a-V_b=\dfrac{84}{11}=7.64\,\text{V}\).</p>`,
String.raw`<p><b>(c) Battery powers.</b> \(\mathcal E_1\) pushes current out of its positive terminal: it delivers \(P_1=\mathcal E_1I_1=(12.0)(2.18)=26.2\,\text{W}\). \(\mathcal E_2\) has current forced into its positive terminal: it absorbs \(\mathcal E_2|I_3|=(6.00)(0.273)=1.64\,\text{W}\) (it is being charged). Resistors: \((2.182)^2(2.00)+(1.909)^2(4.00)+(0.2727)^2(6.00)=9.52+14.58+0.446=24.5\,\text{W}\). And \(26.18-1.64=24.5\,\text{W}\). Energy balances.</p>`],
ans:String.raw`(a) \(2.18\,\text{A}\) up through \(R_1\), \(1.91\,\text{A}\) down through \(R_2\), \(0.273\,\text{A}\) down through \(R_3\); (b) \(7.64\,\text{V}\); (c) \(\mathcal E_1\) delivers \(26.2\,\text{W}\), \(\mathcal E_2\) absorbs \(1.64\,\text{W}\), resistors take \(24.5\,\text{W}\)`},

{ref:"Mock midterm A · Q8",title:"Charging a capacitor",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>An uncharged \(20.0\,\mu\text{F}\) capacitor is connected through a \(50.0\,\text{k}\Omega\) resistor to an ideal \(9.00\,\text{V}\) battery at \(t=0\).</p>
<ol class="parts"><li>(2 points) Find the time constant.</li><li>(2 points) How long until the charge reaches 80.0% of its final value?</li><li>(2 points) What is the current at that moment?</li><li>(2 points) Once fully charged, how much energy did the battery supply, how much is stored, and how much went into the resistor?</li></ol>`,
steps:[String.raw`<p><b>(a) Time constant.</b> \(\tau=RC=(50.0\times10^3)(20.0\times10^{-6})=1.00\,\text{s}\).</p>`,
String.raw`<p><b>(b) Solve the charging law.</b> \(q=Q_f(1-e^{-t/\tau})\). Setting \(q=0.800Q_f\) gives \(e^{-t/\tau}=0.200\), so \(t=\tau\ln5=1.61\,\text{s}\).</p>`,
String.raw`<p><b>(c) Current decays from \(\mathcal E/R\).</b> \(i=\dfrac{\mathcal E}{R}e^{-t/\tau}=\dfrac{9.00}{50.0\times10^3}(0.200)=3.60\times10^{-5}\,\text{A}=36.0\,\mu\text{A}\).</p>`,
String.raw`<p><b>(d) Energy bookkeeping.</b> The final charge \(Q_f=C\mathcal E=180\,\mu\text{C}\) passed through the battery, so it supplied \(Q_f\mathcal E=C\mathcal E^2=1.62\times10^{-3}\,\text{J}\). Stored: \(\tfrac12C\mathcal E^2=8.10\times10^{-4}\,\text{J}\). The other \(8.10\times10^{-4}\,\text{J}\) became heat in the resistor. Exactly half is lost, whatever \(R\) is.</p>`],
ans:String.raw`(a) \(1.00\,\text{s}\); (b) \(1.61\,\text{s}\); (c) \(36.0\,\mu\text{A}\); (d) battery \(1.62\times10^{-3}\,\text{J}\), stored \(8.10\times10^{-4}\,\text{J}\), resistor \(8.10\times10^{-4}\,\text{J}\)`},

{ref:"Mock midterm A · Q9",title:"Proton and deuteron in a field",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A proton starts from rest, is accelerated through a potential difference of \(2.00\,\text{kV}\), and then moves in the \(+x\) direction into a region of uniform magnetic field \(B=0.250\,\text{T}\) pointing into the page (\(-z\)). Use \(m_p=1.67\times10^{-27}\,\text{kg}\).</p>
<ol class="parts"><li>(2 points) Find its speed entering the field.</li><li>(2 points) Find the radius of its circular path.</li><li>(2 points) Find the frequency of its circular motion. Does it depend on the speed?</li><li>(2 points) Which way does the proton curve as it enters (toward \(+y\) or \(-y\))? A deuteron (charge \(+e\), mass \(2m_p\)) goes through the same accelerating voltage and field. Find its radius.</li></ol>`,
steps:[String.raw`<p><b>(a) Energy from the accelerating voltage.</b> \(\tfrac12m_pv^2=eV\), so \(v=\sqrt{\dfrac{2(1.60\times10^{-19})(2000)}{1.67\times10^{-27}}}=6.19\times10^5\,\text{m/s}\).</p>`,
String.raw`<p><b>(b) Magnetic force is the centripetal force.</b> \(evB=\dfrac{m_pv^2}{r}\), so \(r=\dfrac{m_pv}{eB}=\dfrac{(1.67\times10^{-27})(6.19\times10^5)}{(1.60\times10^{-19})(0.250)}=2.58\times10^{-2}\,\text{m}=2.58\,\text{cm}\).</p>`,
String.raw`<p><b>(c) Cyclotron frequency.</b> \(f=\dfrac{eB}{2\pi m_p}=\dfrac{(1.60\times10^{-19})(0.250)}{2\pi(1.67\times10^{-27})}=3.81\times10^6\,\text{Hz}\). It does not depend on speed: a faster proton runs a bigger circle in the same time.</p>`,
String.raw`<p><b>(d) Direction by the right-hand rule.</b> \(\vec F=e\vec v\times\vec B\), and \(\hat{\imath}\times(-\hat k)=+\hat{\jmath}\): the proton curves toward \(+y\) (counterclockwise seen from the front of the page). For the deuteron, \(r=\dfrac{\sqrt{2mV/e}}{B}\) grows as \(\sqrt m\), so \(r_d=\sqrt2\,(2.585\,\text{cm})=3.66\,\text{cm}\). This is how a mass spectrometer separates isotopes.</p>`],
ans:String.raw`(a) \(6.19\times10^5\,\text{m/s}\); (b) \(2.58\,\text{cm}\); (c) \(3.81\,\text{MHz}\), independent of speed; (d) toward \(+y\); deuteron radius \(3.66\,\text{cm}\)`},

{ref:"Mock midterm A · Q10",title:"The hairpin wire",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A long wire carrying \(I=8.00\,\text{A}\) is bent into a hairpin: two long straight parallel sections joined by a semicircle of radius \(R=5.00\,\text{cm}\). The current comes in along the top section (moving left), goes around the semicircle, and leaves along the bottom section (moving right). Point C is the centre of the semicircle.</p>
<figure class="figure"><svg viewBox="0 0 340 200" role="img" aria-label="Hairpin: semicircle on the left joined to two long straight wires going right">
<path class="s" d="M120,40 A60,60 0 0,0 120,160"/><line class="s" x1="120" y1="40" x2="330" y2="40"/><line class="s" x1="120" y1="160" x2="330" y2="160"/>
<path class="af" d="M224,40 l10,-5 v10 z"/><path class="af" d="M236,160 l-10,-5 v10 z"/><path class="af" d="M60,104 l-4,-8 h8 z"/>
<text x="240" y="30">I</text><text x="240" y="180">I</text>
<circle class="af" cx="120" cy="100" r="3"/><text x="128" y="104">C</text>
<line class="m" x1="120" y1="100" x2="120" y2="40"/><text x="106" y="74">R</text><text x="290" y="100">long</text></svg><figcaption>The straight sections start directly above and below C and run to the right.</figcaption></figure>
<ol class="parts"><li>(4 points) Use the Biot-Savart law to find the field at C due to the semicircle alone.</li><li>(3 points) Find the field at C due to each straight section.</li><li>(3 points) Find the total field at C, magnitude and direction.</li></ol>`,
steps:[String.raw`<p><b>(a) Every element of the arc is perpendicular to its line to C.</b> So \(|d\vec l\times\hat r|=dl\) and every contribution points the same way:
\[B_{\text{arc}}=\int\frac{\mu_0I\,dl}{4\pi R^2}=\frac{\mu_0I}{4\pi R^2}(\pi R)=\frac{\mu_0I}{4R}\]
Numerically \(\dfrac{(4\pi\times10^{-7})(8.00)}{4(0.0500)}=5.03\times10^{-5}\,\text{T}\).</p>`,
String.raw`<p><b>(a) Direction.</b> Top to left to bottom is counterclockwise on the page. Curl your right-hand fingers that way: the thumb points out of the page.</p>`,
String.raw`<p><b>(b) A semi-infinite wire, seen from its end.</b> C sits at distance \(R\) from each straight section, opposite the point where it begins. That is half of an infinite wire, so each gives \(B=\dfrac{\mu_0I}{4\pi R}=\dfrac{(4\pi\times10^{-7})(8.00)}{4\pi(0.0500)}=1.60\times10^{-5}\,\text{T}\). Top section: current to the left, C below it, so the field at C is out of the page. Bottom section: current to the right, C above it: also out of the page.</p>`,
String.raw`<p><b>(c) Everything adds.</b>
\[B=\frac{\mu_0I}{4R}\left(1+\frac2\pi\right)=5.03\times10^{-5}+2(1.60\times10^{-5})=8.23\times10^{-5}\,\text{T}\]
out of the page.</p>`],
ans:String.raw`(a) \(5.03\times10^{-5}\,\text{T}\), out of the page; (b) \(1.60\times10^{-5}\,\text{T}\) each, out of the page; (c) \(8.23\times10^{-5}\,\text{T}\) out of the page`}
]},

"90.3":{
idea:String.raw`<p>A second full mock midterm on chapters 21 to 28, with new setups throughout. Ten questions, 100 points, 120 minutes.</p>`,
body:String.raw`<p>Mock midterm B: two conceptual questions, then eight calculations from point charges to a coaxial cable. 100 points.</p>
<div class="w" data-w="timer" data-o='{"k":"mid-b","min":120,"title":"Timer for mock midterm B"}'></div>
<p>Start the timer, then press Continue to go to the questions. The timer keeps running while you work.</p>
<h3>The questions</h3>
<div class="tablewrap"><table class="t qtab"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>dipole in a field (conceptual)</td><td>21.6</td></tr>
<tr><td>Q2</td><td>8</td><td>magnetic force directions (conceptual)</td><td>27.4, 27.7, 28.3</td></tr>
<tr><td>Q3</td><td>10</td><td>three point charges: force and potential</td><td>21.3, 23.2</td></tr>
<tr><td>Q4</td><td>10</td><td>finite charged rod, then a released proton</td><td>21.5, 23.3</td></tr>
<tr><td>Q5</td><td>14</td><td>insulating sphere inside a conducting shell</td><td>22.4, 22.5, 23.3</td></tr>
<tr><td>Q6</td><td>10</td><td>capacitor with a dielectric slab</td><td>24.4, 24.5</td></tr>
<tr><td>Q7</td><td>8</td><td>resistivity and a heater wire</td><td>25.2, 25.5</td></tr>
<tr><td>Q8</td><td>14</td><td>RC circuit with two resistors</td><td>26.2, 26.4</td></tr>
<tr><td>Q9</td><td>8</td><td>torque on a coil</td><td>27.7</td></tr>
<tr><td>Q10</td><td>10</td><td>Ampere's law in a coaxial cable</td><td>28.6, 28.7</td></tr></table></div>
<h3>After the timer stops</h3>
<p>Mark each question with the step by step solutions. Give yourself the points for a part only if your method and your number both match; give half if the setup is right but the arithmetic slips. For every lost point, write one line saying why (setup, sign or direction, algebra, or not knowing the idea), then redo that question two days later without looking.</p>`,
ptitle:"Paper",
problems:[
{ref:"Mock midterm B · Q1",title:"A dipole in a field",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>An electric dipole (charges \(\pm q\) a distance \(d\) apart, dipole moment \(\vec p\) from \(-q\) to \(+q\)) sits in a uniform field \(\vec E\) pointing to the right. Right now \(\vec p\) makes \(60^\circ\) with \(\vec E\), tilted up from it.</p>
<figure class="figure"><svg viewBox="0 0 360 200" role="img" aria-label="Uniform field to the right with a dipole tilted 60 degrees above the field direction">
<line class="m" x1="30" y1="40" x2="330" y2="40"/><path class="af" d="M336,40 l-8,-4 v8 z"/><line class="m" x1="30" y1="100" x2="330" y2="100"/><path class="af" d="M336,100 l-8,-4 v8 z"/><line class="m" x1="30" y1="160" x2="330" y2="160"/><path class="af" d="M336,160 l-8,-4 v8 z"/><text x="300" y="30">E</text>
<line class="s" x1="160" y1="134.6" x2="200" y2="65.4"/>
<circle class="wrf" cx="200" cy="65.4" r="9"/><text x="196" y="70">+</text><circle class="af" cx="160" cy="134.6" r="9"/><text x="156" y="139">&#8722;</text>
<path class="m" d="M204,100 A24,24 0 0,0 192,79.2"/><text x="214" y="64">+q</text><text x="128" y="148">&#8722;q</text><text x="208" y="90">60&#176;</text></svg><figcaption>The dipole axis is tilted 60° above the field lines.</figcaption></figure>
<ol class="parts"><li>(2 points) What is the net force on the dipole?</li><li>(2 points) Which way does the torque turn it, clockwise or counterclockwise? Give the direction of \(\vec\tau=\vec p\times\vec E\).</li><li>(2 points) Rank the potential energy for \(\vec p\) at \(0^\circ\), \(90^\circ\) and \(180^\circ\) to \(\vec E\), highest first.</li><li>(2 points) The same dipole, aligned with the field, is now in a nonuniform field that gets stronger to the right. Is there a net force, and which way?</li></ol>`,
steps:[String.raw`<p><b>(a) Equal and opposite forces.</b> \(+q\) feels \(q\vec E\) to the right and \(-q\) feels \(q\vec E\) to the left. In a uniform field they cancel: net force zero.</p>`,
String.raw`<p><b>(b) The forces form a couple.</b> The force on \(+q\) (up-right end) points right and the force on \(-q\) (down-left end) points left, so the dipole rotates clockwise, toward lining up with \(\vec E\). With \(\vec p\) up-right in the page and \(\vec E\) to the right, \(\vec p\times\vec E\) points into the page, which is clockwise rotation. Its size is \(pE\sin60^\circ\).</p>`,
String.raw`<p><b>(c) Use \(U=-pE\cos\phi\).</b> At \(180^\circ\), \(U=+pE\) (highest); at \(90^\circ\), \(U=0\); at \(0^\circ\), \(U=-pE\) (lowest, the stable orientation). Ranking: \(180^\circ\gt90^\circ\gt0^\circ\).</p>`,
String.raw`<p><b>(d) Nonuniform field.</b> \(+q\) is on the right, where the field is stronger, so the rightward push on it beats the leftward push on \(-q\). Net force to the right, toward the stronger field. This is why a charged comb pulls neutral bits of paper: their induced dipoles are drawn into the stronger field.</p>`],
ans:String.raw`(a) zero; (b) clockwise, \(\vec\tau\) into the page, size \(pE\sin60^\circ\); (c) \(180^\circ\gt90^\circ\gt0^\circ\); (d) yes, toward the stronger field (to the right)`},

{ref:"Mock midterm B · Q2",title:"Which way is the magnetic force?",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>Answer each part with a direction and one sentence of reasoning.</p>
<ol class="parts"><li>(2 points) Two long parallel wires carry currents in the same direction. Do they attract or repel? What if one current is reversed?</li><li>(2 points) An electron moves in the \(+x\) direction through a magnetic field pointing into the page (\(-z\)). Which way is the magnetic force on it?</li><li>(2 points) Can a static magnetic field change the speed of a charged particle? Explain using work.</li><li>(2 points) A rectangular current loop sits in a uniform magnetic field. Is the net force on it zero? Can the net torque be nonzero?</li></ol>`,
steps:[String.raw`<p><b>(a) Field of one wire, force on the other.</b> Wire 1 makes a field circling it; at wire 2 it is perpendicular to wire 2. Using \(\vec F=I\vec L\times\vec B\) with the right-hand rule, parallel currents attract. Reversing one current flips the force: antiparallel currents repel.</p>`,
String.raw`<p><b>(b) Mind the negative charge.</b> \(\vec F=q\vec v\times\vec B\). \(\hat{\imath}\times(-\hat k)=+\hat{\jmath}\), but \(q=-e\), so the force points in \(-y\) (down the page).</p>`,
String.raw`<p><b>(c) The force is always perpendicular to the velocity.</b> So \(\vec F\cdot\vec v=0\) and the magnetic force does no work. By the work-energy theorem, the kinetic energy and the speed stay the same; only the direction changes.</p>`,
String.raw`<p><b>(d) Forces cancel in pairs, torques need not.</b> In a uniform field, \(\vec F=I\oint d\vec l\times\vec B=I\left(\oint d\vec l\right)\times\vec B=0\), because a closed loop's \(\oint d\vec l=0\). The forces on opposite sides can still act along different lines and form a couple, so \(\vec\tau=\vec\mu\times\vec B\) is nonzero unless \(\vec\mu\) is parallel or antiparallel to \(\vec B\). This is the motor.</p>`],
ans:String.raw`(a) attract; repel if one is reversed; (b) \(-y\); (c) no, the force does no work; (d) net force zero; torque can be nonzero (\(\vec\mu\times\vec B\))`},

{ref:"Mock midterm B · Q3",title:"Three charges on a right triangle",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>Point charges \(q_1=+3.00\,\mu\text{C}\) at the origin, \(q_2=-4.00\,\mu\text{C}\) at \((0.300\,\text{m},0)\) and \(q_3=+2.00\,\mu\text{C}\) at \((0,0.400\,\text{m})\) are held in place.</p>
<figure class="figure"><svg viewBox="0 0 300 220" role="img" aria-label="Three charges at three corners of a 0.3 by 0.4 metre rectangle; the fourth corner P is empty">
<line class="m" x1="60" y1="180" x2="180" y2="180"/><line class="m" x1="60" y1="180" x2="60" y2="20"/><line class="m" x1="180" y1="180" x2="60" y2="20"/><line class="m" x1="180" y1="180" x2="180" y2="20"/><line class="m" x1="60" y1="20" x2="180" y2="20"/>
<circle class="wrf" cx="60" cy="180" r="9"/><text x="56" y="185">+</text><text x="20" y="200">q1</text>
<circle class="af" cx="180" cy="180" r="9"/><text x="176" y="185">&#8722;</text><text x="192" y="200">q2</text>
<circle class="wrf" cx="60" cy="20" r="9"/><text x="56" y="25">+</text><text x="22" y="24">q3</text>
<circle class="af" cx="180" cy="20" r="3"/><text x="190" y="24">P</text>
<text x="104" y="204">0.300 m</text><text x="66" y="110">0.400 m</text></svg><figcaption>P is the empty fourth corner, at (0.300 m, 0.400 m).</figcaption></figure>
<ol class="parts"><li>(6 points) Find the net electric force on \(q_3\): components, magnitude and direction.</li><li>(4 points) Find the electric potential at P, and the work an external agent must do to bring a \(+1.00\,\mu\text{C}\) charge from far away to P.</li></ol>`,
steps:[String.raw`<p><b>(a) Force from \(q_1\).</b> Distance \(0.400\,\text{m}\), both positive, so it pushes \(q_3\) up (\(+y\)): \(F_{13}=\dfrac{(8.99\times10^9)(3.00\times10^{-6})(2.00\times10^{-6})}{(0.400)^2}=0.337\,\text{N}\).</p>`,
String.raw`<p><b>(a) Force from \(q_2\).</b> Distance \(\sqrt{0.300^2+0.400^2}=0.500\,\text{m}\). Opposite signs, so it pulls \(q_3\) toward \(q_2\), along the unit vector \((0.600,-0.800)\). Size \(\dfrac{(8.99\times10^9)(4.00\times10^{-6})(2.00\times10^{-6})}{(0.500)^2}=0.288\,\text{N}\), components \((0.173,\,-0.230)\,\text{N}\).</p>`,
String.raw`<p><b>(a) Add the vectors.</b> \(F_x=0.173\,\text{N}\), \(F_y=0.337-0.230=0.107\,\text{N}\). Magnitude \(\sqrt{0.173^2+0.107^2}=0.203\,\text{N}\), at \(\arctan(0.107/0.173)=31.8^\circ\) above the \(+x\) axis.</p>`,
String.raw`<p><b>(b) Potential is a scalar sum.</b> The distances from P are \(0.500\,\text{m}\) to \(q_1\), \(0.400\,\text{m}\) to \(q_2\), \(0.300\,\text{m}\) to \(q_3\):
\[\begin{aligned}V_P&=k\left(\frac{3.00}{0.500}-\frac{4.00}{0.400}+\frac{2.00}{0.300}\right)\times10^{-6}\\&=(5.394-8.990+5.993)\times10^4=2.40\times10^4\,\text{V}\end{aligned}\]</p>`,
String.raw`<p><b>(b) Work by the agent.</b> \(W=qV_P=(1.00\times10^{-6})(2.40\times10^4)=2.40\times10^{-2}\,\text{J}\), positive because P is at a positive potential.</p>`],
ans:String.raw`(a) \(\vec F=(0.173,\,0.107)\,\text{N}\), \(0.203\,\text{N}\) at \(31.8^\circ\) above \(+x\); (b) \(V_P=2.40\times10^4\,\text{V}\), \(W=2.40\times10^{-2}\,\text{J}\)`},

{ref:"Mock midterm B · Q4",title:"Beyond the end of a charged rod",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A thin rod of length \(L=0.400\,\text{m}\) lies on the \(x\)-axis from \(x=0\) to \(x=L\) and carries \(Q=+8.00\,\text{nC}\) spread uniformly. Point P is on the axis at \(x=0.500\,\text{m}\), a distance \(d=0.100\,\text{m}\) beyond the end.</p>
<figure class="figure"><svg viewBox="0 0 340 120" role="img" aria-label="A charged rod along the x axis with point P on the axis beyond its right end">
<line class="a" x1="40" y1="60" x2="240" y2="60" stroke-width="6"/><text x="70" y="50">+ + + + + + + +</text>
<circle class="af" cx="290" cy="60" r="3"/><text x="294" y="52">P</text>
<line class="m" x1="40" y1="85" x2="240" y2="85"/><text x="132" y="102">L</text><line class="m" x1="240" y1="85" x2="290" y2="85"/><text x="260" y="102">d</text><text x="30" y="80">0</text></svg><figcaption>P lies on the rod's line, past its right end.</figcaption></figure>
<ol class="parts"><li>(4 points) Find the electric field at P by integration.</li><li>(3 points) Find the electric potential at P (zero at infinity).</li><li>(3 points) A proton is released from rest at P. Find its speed when it is very far away.</li></ol>`,
steps:[String.raw`<p><b>(a) A slice of the rod.</b> \(\lambda=Q/L=2.00\times10^{-8}\,\text{C/m}\). The slice at \(x\) has charge \(\lambda\,dx\) at distance \(L+d-x\) from P, and every slice pushes in \(+x\):
\[E=\int_0^L\frac{k\lambda\,dx}{(L+d-x)^2}=k\lambda\left[\frac1d-\frac1{L+d}\right]=\frac{kQ}{d(L+d)}\]</p>`,
String.raw`<p><b>(a) Number.</b> \(E=\dfrac{(8.99\times10^9)(8.00\times10^{-9})}{(0.100)(0.500)}=1.44\times10^3\,\text{N/C}\), in \(+x\). Check: far away, \(d\gg L\) gives \(kQ/d^2\), a point charge.</p>`,
String.raw`<p><b>(b) Integrate the scalar.</b>
\[V=\int_0^L\frac{k\lambda\,dx}{L+d-x}=\frac{kQ}{L}\ln\frac{L+d}{d}=(179.8)\ln5=289\,\text{V}\]</p>`,
String.raw`<p><b>(c) Energy conservation.</b> The proton is pushed away and its potential energy \(eV\) turns into kinetic energy: \(\tfrac12m_pv^2=eV\), so \(v=\sqrt{\dfrac{2(1.60\times10^{-19})(289.4)}{1.67\times10^{-27}}}=2.35\times10^5\,\text{m/s}\).</p>`],
ans:String.raw`(a) \(E=kQ/[d(L+d)]=1.44\times10^3\,\text{N/C}\) in \(+x\); (b) \(289\,\text{V}\); (c) \(2.35\times10^5\,\text{m/s}\)`},

{ref:"Mock midterm B · Q5",title:"A sphere inside a charged shell",size:"Exam question",pts:"14 points",mock:true,
q:String.raw`<p>A solid insulating sphere of radius \(a=4.00\,\text{cm}\) carries \(Q=+6.00\,\text{nC}\) spread uniformly through its volume. It is centred inside a thick conducting shell with inner radius \(b=8.00\,\text{cm}\) and outer radius \(c=10.0\,\text{cm}\). The shell carries net charge \(-2.00\,\text{nC}\).</p>
<figure class="figure"><svg viewBox="0 0 260 200" role="img" aria-label="Concentric insulating sphere and thick conducting shell">
<path class="zl" fill-rule="evenodd" d="M55,100 a75,75 0 1,0 150,0 a75,75 0 1,0 -150,0 Z M70,100 a60,60 0 1,0 120,0 a60,60 0 1,0 -120,0 Z"/>
<circle class="z" cx="130" cy="100" r="30"/><circle class="s" cx="130" cy="100" r="30"/>
<line class="m" x1="130" y1="100" x2="160" y2="100"/><text x="140" y="94">a</text>
<line class="m" x1="130" y1="100" x2="88" y2="142"/><text x="96" y="128">b</text>
<line class="m" x1="130" y1="100" x2="130" y2="25"/><text x="134" y="40">c</text><text x="214" y="60">shell</text></svg><figcaption>The inner disk is the charged insulator; the ring is the conductor.</figcaption></figure>
<ol class="parts"><li>(3 points) Find the charge on the shell's inner surface and on its outer surface.</li><li>(5 points) Find \(E(r)\) in each of the four regions: \(r\lt a\), \(a\lt r\lt b\), \(b\lt r\lt c\), \(r\gt c\).</li><li>(3 points) Evaluate \(E\) at \(r=2.00\), \(6.00\), \(9.00\) and \(12.0\,\text{cm}\).</li><li>(3 points) Find the potential difference \(V(a)-V(b)\) between the sphere's surface and the shell's inner surface.</li></ol>`,
steps:[String.raw`<p><b>(a) Gauss inside the metal.</b> A Gaussian sphere inside the conductor has \(E=0\), so it encloses zero charge: the inner surface holds \(-6.00\,\text{nC}\). The shell's total is \(-2.00\,\text{nC}\), so the outer surface holds \(-2.00-(-6.00)=+4.00\,\text{nC}\).</p>`,
String.raw`<p><b>(b) Inside the sphere.</b> A Gaussian sphere of radius \(r\lt a\) encloses \(Q\,r^3/a^3\): \(E\,4\pi r^2=\dfrac{Qr^3}{\epsilon_0a^3}\), so \(E=\dfrac{kQr}{a^3}\), growing linearly.</p>`,
String.raw`<p><b>(b) The other regions.</b> For \(a\lt r\lt b\): \(E=\dfrac{kQ}{r^2}\). For \(b\lt r\lt c\): \(E=0\) (inside the conductor). For \(r\gt c\): the enclosed charge is \(+4.00\,\text{nC}\), so \(E=\dfrac{k(4.00\,\text{nC})}{r^2}\). All radially outward.</p>`,
String.raw`<p><b>(c) Numbers.</b> \(kQ=53.94\,\text{N}\cdot\text{m}^2/\text{C}\).
\[\begin{aligned}E(2.00)&=\frac{53.94(0.0200)}{(0.0400)^3}=1.69\times10^4\,\text{N/C}\\ E(6.00)&=\frac{53.94}{(0.0600)^2}=1.50\times10^4\,\text{N/C}\\ E(9.00)&=0\\ E(12.0)&=\frac{(8.99\times10^9)(4.00\times10^{-9})}{(0.120)^2}=2.50\times10^3\,\text{N/C}\end{aligned}\]</p>`,
String.raw`<p><b>(d) Integrate across the gap.</b>
\[V(a)-V(b)=\int_a^b\frac{kQ}{r^2}dr=kQ\left(\frac1a-\frac1b\right)=53.94(25.0-12.5)=674\,\text{V}\]
Only the charge inside matters here; the shell's charges change \(V\) at both radii by the same amount.</p>`],
ans:String.raw`(a) inner \(-6.00\,\text{nC}\), outer \(+4.00\,\text{nC}\); (b) \(kQr/a^3\), \(kQ/r^2\), \(0\), \(k(4.00\,\text{nC})/r^2\); (c) \(1.69\times10^4\), \(1.50\times10^4\), \(0\), \(2.50\times10^3\,\text{N/C}\); (d) \(674\,\text{V}\)`},

{ref:"Mock midterm B · Q6",title:"A slab in a capacitor",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A parallel-plate capacitor has plate area \(A=0.0200\,\text{m}^2\) and gap \(d=4.00\,\text{mm}\). It stays connected to a \(100\,\text{V}\) battery while a dielectric slab with \(\kappa=4.00\) and thickness \(2.00\,\text{mm}\) is slid in, resting on the bottom plate and covering its whole area.</p>
<figure class="figure"><svg viewBox="0 0 330 180" role="img" aria-label="Parallel plates with a dielectric slab filling the lower half of the gap">
<line class="s" x1="60" y1="40" x2="240" y2="40" stroke-width="3"/><line class="s" x1="60" y1="140" x2="240" y2="140" stroke-width="3"/>
<rect class="zl" x="60" y="90" width="180" height="50"/><text x="136" y="120">&#954; = 4.00</text><text x="138" y="70">air</text>
<line class="m" x1="260" y1="40" x2="260" y2="90"/><text x="266" y="70">2.00 mm</text><line class="m" x1="260" y1="90" x2="260" y2="140"/><text x="266" y="120">2.00 mm</text>
<text x="30" y="44">+</text><text x="30" y="144">&#8722;</text></svg><figcaption>Half the gap is air, half is dielectric.</figcaption></figure>
<ol class="parts"><li>(3 points) Find the capacitance before and after the slab goes in.</li><li>(2 points) Find the charge on the plates after.</li><li>(3 points) Find the electric field in the air gap and in the slab. Check that they add up to 100 V.</li><li>(2 points) Find the induced charge on the surface of the slab.</li></ol>`,
steps:[String.raw`<p><b>(a) Before.</b> \(C_0=\dfrac{\epsilon_0A}{d}=\dfrac{(8.85\times10^{-12})(0.0200)}{0.00400}=4.43\times10^{-11}\,\text{F}=44.3\,\text{pF}\).</p>`,
String.raw`<p><b>(a) After: two capacitors in series.</b> The air layer and the slab layer share the same charge, so they are in series:
\[C=\frac{\epsilon_0A}{(d-t)+t/\kappa}=\frac{(8.85\times10^{-12})(0.0200)}{0.00200+0.000500}=70.8\,\text{pF}\]
That is \(1.60\,C_0\), not \(4C_0\), because only half the gap is filled.</p>`,
String.raw`<p><b>(b) Charge.</b> The battery holds \(V=100\,\text{V}\): \(Q=CV=7.08\times10^{-9}\,\text{C}=7.08\,\text{nC}\) (up from \(4.43\,\text{nC}\); the battery pushed more charge on).</p>`,
String.raw`<p><b>(c) Fields.</b> In air, \(E=\dfrac{\sigma}{\epsilon_0}=\dfrac{Q}{\epsilon_0A}=\dfrac{7.08\times10^{-9}}{(8.85\times10^{-12})(0.0200)}=4.00\times10^4\,\text{V/m}\). In the slab it is reduced by \(\kappa\): \(1.00\times10^4\,\text{V/m}\). Check: \((4.00\times10^4)(0.00200)+(1.00\times10^4)(0.00200)=80+20=100\,\text{V}\).</p>`,
String.raw`<p><b>(d) Induced charge.</b> \(Q_i=Q\left(1-\dfrac1\kappa\right)=(7.08\,\text{nC})(0.750)=5.31\,\text{nC}\). It sits on the slab's top face with sign opposite to the top plate (negative), and \(+5.31\,\text{nC}\) on its bottom face.</p>`],
ans:String.raw`(a) \(44.3\,\text{pF}\), then \(70.8\,\text{pF}\); (b) \(7.08\,\text{nC}\); (c) \(4.00\times10^4\,\text{V/m}\) in air, \(1.00\times10^4\,\text{V/m}\) in the slab; (d) \(5.31\,\text{nC}\)`},

{ref:"Mock midterm B · Q7",title:"Designing a heater wire",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A heater is to dissipate \(500\,\text{W}\) when connected to \(120\,\text{V}\). It is made of nichrome wire (resistivity \(1.10\times10^{-6}\,\Omega\cdot\text{m}\), taken as constant) of diameter \(0.500\,\text{mm}\).</p>
<ol class="parts"><li>(2 points) What resistance is needed?</li><li>(2 points) What length of wire?</li><li>(2 points) Find the current density and the electric field inside the wire.</li><li>(2 points) Two of these heaters are connected in series across \(120\,\text{V}\). What total power do they give?</li></ol>`,
steps:[String.raw`<p><b>(a) Power at fixed voltage.</b> \(P=V^2/R\), so \(R=\dfrac{(120)^2}{500}=28.8\,\Omega\).</p>`,
String.raw`<p><b>(b) Length from resistivity.</b> \(A=\pi(0.250\times10^{-3})^2=1.963\times10^{-7}\,\text{m}^2\), and \(L=\dfrac{RA}{\rho}=\dfrac{(28.8)(1.963\times10^{-7})}{1.10\times10^{-6}}=5.14\,\text{m}\).</p>`,
String.raw`<p><b>(c) Current density and field.</b> \(I=V/R=4.17\,\text{A}\), so \(J=I/A=2.12\times10^7\,\text{A/m}^2\). Then \(E=\rho J=(1.10\times10^{-6})(2.12\times10^7)=23.3\,\text{V/m}\). Check: \(V/L=120/5.14=23.3\,\text{V/m}\).</p>`,
String.raw`<p><b>(d) Series doubles the resistance.</b> \(P=\dfrac{V^2}{2R}=\dfrac{(120)^2}{57.6}=250\,\text{W}\): half, not double. Each heater gets only \(60\,\text{V}\).</p>`],
ans:String.raw`(a) \(28.8\,\Omega\); (b) \(5.14\,\text{m}\); (c) \(J=2.12\times10^7\,\text{A/m}^2\), \(E=23.3\,\text{V/m}\); (d) \(250\,\text{W}\)`},

{ref:"Mock midterm B · Q8",title:"A capacitor with two resistors",size:"Exam question",pts:"14 points",mock:true,
q:String.raw`<p>In the circuit, \(\mathcal E=24.0\,\text{V}\), \(R_1=4.00\,\text{k}\Omega\), \(R_2=12.0\,\text{k}\Omega\) and \(C=5.00\,\mu\text{F}\). The capacitor is uncharged when switch S is closed at \(t=0\).</p>
<figure class="figure"><svg viewBox="0 0 340 200" role="img" aria-label="Battery, switch and R1 in series, feeding R2 and C in parallel">
<line class="s" x1="40" y1="95" x2="40" y2="30"/><line class="s" x1="40" y1="30" x2="70" y2="30"/><circle class="s" cx="72" cy="30" r="2.5"/><line class="s" x1="74" y1="29" x2="100" y2="16"/><circle class="s" cx="102" cy="30" r="2.5"/><text x="80" y="12">S</text>
<polyline class="s" points="104,30 120,30 123,22 129,38 135,22 141,38 147,22 153,38 156,30 210,30"/><text x="130" y="54">R1</text>
<polyline class="s" points="210,30 210,82 202,86 218,92 202,98 218,104 202,110 210,114 210,170"/><text x="222" y="104">R2</text>
<polyline class="s" points="210,30 300,30 300,94"/><line class="s" x1="285" y1="94" x2="315" y2="94"/><line class="s" x1="285" y1="104" x2="315" y2="104"/><polyline class="s" points="300,104 300,170"/><text x="320" y="104">C</text>
<polyline class="s" points="300,170 40,170 40,105"/>
<line class="s" x1="25" y1="95" x2="55" y2="95"/><line class="s" x1="32" y1="105" x2="48" y2="105"/><text x="60" y="92">+</text><text x="58" y="124">&#8496;</text>
<circle class="af" cx="210" cy="30" r="3"/><circle class="af" cx="210" cy="170" r="3"/></svg><figcaption>R2 and C are in parallel with each other, and in series with R1.</figcaption></figure>
<ol class="parts"><li>(3 points) Find the current through \(R_1\) just after S is closed.</li><li>(3 points) Find the current through \(R_1\) and the capacitor voltage a long time later.</li><li>(4 points) Find the time constant for charging. (Hint: what resistance does the capacitor see?)</li><li>(4 points) After a long time, S is opened. Find the time constant for discharging and the time for the capacitor voltage to fall to \(5.00\,\text{V}\).</li></ol>`,
steps:[String.raw`<p><b>(a) An uncharged capacitor acts like a wire.</b> At \(t=0^+\), \(V_C=0\), so \(R_2\) has no voltage and no current. All current goes through \(R_1\) and the capacitor: \(I=\dfrac{\mathcal E}{R_1}=\dfrac{24.0}{4.00\times10^3}=6.00\,\text{mA}\).</p>`,
String.raw`<p><b>(b) A charged capacitor acts like a break.</b> No current reaches the capacitor, so \(R_1\) and \(R_2\) are in series: \(I=\dfrac{24.0}{16.0\times10^3}=1.50\,\text{mA}\). The capacitor sits across \(R_2\): \(V_C=IR_2=18.0\,\text{V}\).</p>`,
String.raw`<p><b>(c) The resistance the capacitor sees.</b> Turn the ideal battery into a wire and look from the capacitor's terminals: \(R_1\) and \(R_2\) are in parallel, \(R_{\text{th}}=\dfrac{(4.00)(12.0)}{16.0}=3.00\,\text{k}\Omega\). So \(\tau_{\text{charge}}=R_{\text{th}}C=(3.00\times10^3)(5.00\times10^{-6})=15.0\,\text{ms}\). (You can also get this by writing the loop and junction rules and solving the differential equation; the exponent comes out the same.)</p>`,
String.raw`<p><b>(d) Discharging through \(R_2\) only.</b> With S open, the capacitor's only path is \(R_2\): \(\tau=R_2C=(12.0\times10^3)(5.00\times10^{-6})=60.0\,\text{ms}\). It starts at \(18.0\,\text{V}\), so \(5.00=18.0\,e^{-t/\tau}\) and \(t=\tau\ln\dfrac{18.0}{5.00}=(60.0\,\text{ms})(1.281)=76.9\,\text{ms}\).</p>`],
ans:String.raw`(a) \(6.00\,\text{mA}\); (b) \(1.50\,\text{mA}\), \(V_C=18.0\,\text{V}\); (c) \(\tau=(R_1\parallel R_2)C=15.0\,\text{ms}\); (d) \(\tau=60.0\,\text{ms}\), \(t=76.9\,\text{ms}\)`},

{ref:"Mock midterm B · Q9",title:"Torque on a coil",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A rectangular coil of 50 turns, \(4.00\,\text{cm}\times6.00\,\text{cm}\), carries \(2.00\,\text{A}\) in a uniform field \(B=0.300\,\text{T}\). The coil's normal (the direction of \(\vec\mu\)) makes \(30.0^\circ\) with \(\vec B\).</p>
<ol class="parts"><li>(2 points) Find the magnitude of the coil's magnetic moment.</li><li>(3 points) Find the torque on the coil. Which way does it turn the coil? What is the largest torque this coil could feel in this field?</li><li>(3 points) The coil is released and swings round until \(\vec\mu\) lines up with \(\vec B\). How much work does the magnetic field do?</li></ol>`,
steps:[String.raw`<p><b>(a) Moment.</b> \(\mu=NIA=(50)(2.00)(0.0400\times0.0600)=0.240\,\text{A}\cdot\text{m}^2\).</p>`,
String.raw`<p><b>(b) Torque.</b> \(\tau=\mu B\sin\phi=(0.240)(0.300)\sin30.0^\circ=3.60\times10^{-2}\,\text{N}\cdot\text{m}\). \(\vec\tau=\vec\mu\times\vec B\) turns \(\vec\mu\) toward \(\vec B\), shrinking the angle. The largest torque, at \(90^\circ\), is \(\mu B=7.20\times10^{-2}\,\text{N}\cdot\text{m}\).</p>`,
String.raw`<p><b>(c) Use the potential energy.</b> \(U=-\mu B\cos\phi\). From \(30.0^\circ\) to \(0^\circ\): \(\Delta U=-\mu B(1-\cos30.0^\circ)=-(0.0720)(0.134)=-9.65\times10^{-3}\,\text{J}\). The field does \(W=-\Delta U=+9.65\times10^{-3}\,\text{J}\).</p>`],
ans:String.raw`(a) \(0.240\,\text{A}\cdot\text{m}^2\); (b) \(3.60\times10^{-2}\,\text{N}\cdot\text{m}\), turning \(\vec\mu\) toward \(\vec B\); max \(7.20\times10^{-2}\,\text{N}\cdot\text{m}\); (c) \(9.65\times10^{-3}\,\text{J}\)`},

{ref:"Mock midterm B · Q10",title:"Inside a coaxial cable",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A long coaxial cable has a solid inner conductor of radius \(a=1.00\,\text{mm}\) carrying \(I=5.00\,\text{A}\) out of the page, spread uniformly over its cross-section. The outer conductor is a thick tube from \(b=4.00\,\text{mm}\) to \(c=5.00\,\text{mm}\) carrying \(5.00\,\text{A}\) into the page, also spread uniformly.</p>
<figure class="figure"><svg viewBox="0 0 240 200" role="img" aria-label="Cross-section of a coaxial cable: inner solid conductor and outer thick tube">
<path class="zl" fill-rule="evenodd" d="M45,100 a75,75 0 1,0 150,0 a75,75 0 1,0 -150,0 Z M60,100 a60,60 0 1,0 120,0 a60,60 0 1,0 -120,0 Z"/>
<circle class="zl" cx="120" cy="100" r="15"/><circle class="af" cx="120" cy="100" r="3"/>
<text x="113" y="38">&#215;</text><text x="113" y="172">&#215;</text><text x="48" y="104">&#215;</text><text x="182" y="104">&#215;</text>
<line class="m" x1="120" y1="100" x2="131" y2="111"/><line class="m" x1="120" y1="100" x2="78" y2="142"/><text x="86" y="130">b</text><line class="m" x1="120" y1="100" x2="173" y2="47"/><text x="160" y="72">c</text><text x="136" y="96">a</text></svg><figcaption>Dot: current out of the page in the core. Crosses: return current into the page in the tube.</figcaption></figure>
<ol class="parts"><li>(4 points) Use Ampere's law to find \(B(r)\) in the four regions \(r\lt a\), \(a\lt r\lt b\), \(b\lt r\lt c\), \(r\gt c\).</li><li>(4 points) Evaluate \(B\) at \(r=0.500\), \(3.00\), \(4.50\) and \(6.00\,\text{mm}\).</li><li>(2 points) Give the direction of \(\vec B\) between the conductors, and say why the cable doesn't disturb nearby circuits.</li></ol>`,
steps:[String.raw`<p><b>(a) Amperian circles.</b> By symmetry \(\vec B\) circles the axis with the same size all the way round, so \(\oint\vec B\cdot d\vec l=B(2\pi r)=\mu_0I_{\text{enc}}\). The work is finding \(I_{\text{enc}}\) in each region.</p>`,
String.raw`<p><b>(a) The four regions.</b> \(r\lt a\): \(I_{\text{enc}}=Ir^2/a^2\), so \(B=\dfrac{\mu_0Ir}{2\pi a^2}\). \(a\lt r\lt b\): \(B=\dfrac{\mu_0I}{2\pi r}\). \(b\lt r\lt c\): \(I_{\text{enc}}=I\left(1-\dfrac{r^2-b^2}{c^2-b^2}\right)\), so \(B=\dfrac{\mu_0I}{2\pi r}\cdot\dfrac{c^2-r^2}{c^2-b^2}\). \(r\gt c\): \(I_{\text{enc}}=0\), \(B=0\).</p>`,
String.raw`<p><b>(b) Numbers.</b> \(\mu_0I/2\pi=1.00\times10^{-6}\,\text{T}\cdot\text{m}\).
\[\begin{aligned}B(0.500\,\text{mm})&=\frac{(1.00\times10^{-6})(0.500\times10^{-3})}{(1.00\times10^{-3})^2}=5.00\times10^{-4}\,\text{T}\\ B(3.00\,\text{mm})&=\frac{1.00\times10^{-6}}{3.00\times10^{-3}}=3.33\times10^{-4}\,\text{T}\end{aligned}\]</p>`,
String.raw`<p><b>(b) In the tube and outside.</b> At \(4.50\,\text{mm}\): \(I_{\text{enc}}=5.00\cdot\dfrac{25.0-20.25}{25.0-16.0}=2.64\,\text{A}\), so \(B=\dfrac{(2.00\times10^{-7})(2.64)}{4.50\times10^{-3}}=1.17\times10^{-4}\,\text{T}\). At \(6.00\,\text{mm}\): \(B=0\).</p>`,
String.raw`<p><b>(c) Direction and shielding.</b> With the core current out of the page, the right-hand rule gives \(\vec B\) counterclockwise (seen from the front of the page). Outside the cable the two currents cancel, so \(B=0\) there: the cable makes no field outside to disturb other circuits.</p>`],
ans:String.raw`(a) \(\dfrac{\mu_0Ir}{2\pi a^2}\), \(\dfrac{\mu_0I}{2\pi r}\), \(\dfrac{\mu_0I}{2\pi r}\dfrac{c^2-r^2}{c^2-b^2}\), \(0\); (b) \(5.00\times10^{-4}\), \(3.33\times10^{-4}\), \(1.17\times10^{-4}\,\text{T}\), \(0\); (c) counterclockwise; zero outside`}
]},

"90.4":{
idea:String.raw`<p>A full mock final covering chapters 29 to 37 and the quantum computing intro. Ten questions, 100 points, 120 minutes.</p>`,
body:String.raw`<p>Mock final A: induction and inductance, AC, waves and optics, relativity, and one qubit question. 100 points.</p>
<div class="w" data-w="timer" data-o='{"k":"fin-a","min":120,"title":"Timer for mock final A"}'></div>
<p>Start the timer, then press Continue to go to the questions. The timer keeps running while you work.</p>
<h3>The questions</h3>
<div class="tablewrap"><table class="t qtab"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>magnet falling through a loop (conceptual)</td><td>29.3</td></tr>
<tr><td>Q2</td><td>12</td><td>rod on rails pulled by a constant force</td><td>29.4</td></tr>
<tr><td>Q3</td><td>10</td><td>induced electric field, ring current</td><td>29.2, 29.5</td></tr>
<tr><td>Q4</td><td>12</td><td>RL circuit, then LC oscillation</td><td>30.3, 30.4, 30.5</td></tr>
<tr><td>Q5</td><td>12</td><td>series L-R-C at 60 Hz: phase, power, voltages</td><td>31.1, 31.3, 31.4</td></tr>
<tr><td>Q6</td><td>8</td><td>sunlight on a solar sail</td><td>32.3, 32.4</td></tr>
<tr><td>Q7</td><td>10</td><td>glass to water: critical and Brewster angles, polarizers</td><td>33.2, 33.3, 33.5</td></tr>
<tr><td>Q8</td><td>10</td><td>double slit with a single-slit envelope</td><td>35.2, 35.3, 36.2, 36.4</td></tr>
<tr><td>Q9</td><td>10</td><td>trip to a star, Doppler shift</td><td>37.3, 37.4, 37.6</td></tr>
<tr><td>Q10</td><td>8</td><td>one qubit: measurement and gates</td><td>38.1, 38.2, 38.3</td></tr></table></div>
<h3>After the timer stops</h3>
<p>Mark each question with the step by step solutions. Give yourself the points for a part only if your method and your number both match; give half if the setup is right but the arithmetic slips. For every lost point, write one line saying why (setup, sign or direction, algebra, or not knowing the idea), then redo that question two days later without looking.</p>`,
ptitle:"Paper",
problems:[
{ref:"Mock final A · Q1",title:"A magnet falls through a loop",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A bar magnet, north pole down, is dropped from above along the axis of a horizontal copper ring and falls through it.</p>
<figure class="figure"><svg viewBox="0 0 260 200" role="img" aria-label="Bar magnet with north pole down above a horizontal ring">
<rect class="z" x="110" y="20" width="40" height="34"/><rect class="zl" x="110" y="54" width="40" height="34"/><rect class="s" x="110" y="20" width="40" height="68"/>
<text x="125" y="42">S</text><text x="125" y="76">N</text>
<line class="s" x1="180" y1="40" x2="180" y2="85"/><path class="af" d="M180,92 l-4,-8 h8 z"/><text x="188" y="66">v</text>
<ellipse class="a" cx="130" cy="150" rx="70" ry="16"/><text x="206" y="154">ring</text></svg><figcaption>The ring is seen at a slant; its axis is vertical.</figcaption></figure>
<ol class="parts"><li>(2 points) As the magnet approaches from above, which way does the induced current flow, viewed from above?</li><li>(2 points) After the magnet has passed through and is falling away below, which way does the current flow, viewed from above?</li><li>(2 points) Is the magnet's acceleration less than, equal to, or greater than \(g\) while approaching? While leaving?</li><li>(2 points) The ring is cut so it has a small gap. What changes?</li></ol>`,
steps:[String.raw`<p><b>(a) Track the flux.</b> Field lines leave the north pole, so below the magnet the field at the ring points down. As the magnet comes closer this downward flux grows. Lenz's law: the induced current makes an upward field to oppose the change. Upward field inside the ring means counterclockwise viewed from above (right-hand rule).</p>`,
String.raw`<p><b>(b) Flux still down, now shrinking.</b> With the magnet below, the ring is above its south pole, where field lines run down into the magnet. So the flux is still downward, but decreasing. The induced field points down to keep it up: clockwise viewed from above.</p>`,
String.raw`<p><b>(c) Both forces oppose the motion.</b> Approaching, the induced field points up, so the ring acts like a magnet with its north side up, repelling the magnet's north pole: an upward force. Leaving, the induced field points down, so the ring's north side is now down, and it attracts the magnet's south pole (its top end, just below the ring) upward. Both times the force on the magnet is up, so \(a\lt g\) in both stages. The ring takes kinetic energy and turns it into heat.</p>`,
String.raw`<p><b>(d) Emf without current.</b> The changing flux still induces an emf around the ring, but no current can flow through the gap. No current means no magnetic force on the magnet, so it falls with \(a=g\).</p>`],
ans:String.raw`(a) counterclockwise from above; (b) clockwise from above; (c) less than \(g\) both times; (d) an emf still appears but no current flows, and the magnet falls freely`},

{ref:"Mock final A · Q2",title:"Pulling a rod on rails",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A metal rod of mass \(m=0.200\,\text{kg}\) slides without friction on two horizontal rails \(L=0.500\,\text{m}\) apart, joined at the left end by a resistor \(R=2.00\,\Omega\). A uniform field \(B=0.800\,\text{T}\) points into the page. Starting from rest at \(t=0\), the rod is pulled to the right by a constant force \(F=1.20\,\text{N}\). Ignore the resistance of the rod and rails.</p>
<figure class="figure"><svg viewBox="0 0 360 200" role="img" aria-label="Two rails joined by a resistor on the left, a rod pulled right in a field into the page">
<line class="s" x1="40" y1="50" x2="330" y2="50"/><line class="s" x1="40" y1="150" x2="330" y2="150"/>
<polyline class="s" points="40,50 40,82 32,86 48,92 32,98 48,104 32,110 40,114 40,150"/><text x="52" y="104">R</text>
<line class="a" x1="220" y1="44" x2="220" y2="156" stroke-width="4"/><line class="s" x1="226" y1="100" x2="280" y2="100"/><path class="af" d="M288,100 l-8,-4 v8 z"/><text x="262" y="92">F</text>
<text x="100" y="80">&#215;</text><text x="150" y="80">&#215;</text><text x="100" y="130">&#215;</text><text x="150" y="130">&#215;</text><text x="300" y="80">&#215;</text><text x="300" y="130">&#215;</text>
<text x="228" y="134">L</text><text x="130" y="185">B into the page</text></svg><figcaption>The circuit is the resistor, the two rails and the rod.</figcaption></figure>
<ol class="parts"><li>(3 points) When the rod moves at speed \(v\), find the emf and the current in terms of \(v\), and the direction of the current in the rod.</li><li>(3 points) Find the terminal speed.</li><li>(3 points) At terminal speed, compare the power delivered by \(F\) with the power dissipated in \(R\).</li><li>(3 points) Write \(v(t)\) and find the speed at \(t=2.50\,\text{s}\).</li></ol>`,
steps:[String.raw`<p><b>(a) Motional emf.</b> \(\mathcal E=BLv=(0.800)(0.500)v=0.400v\) (volts, with \(v\) in m/s), and \(I=\mathcal E/R=0.200v\). The flux into the page grows as the loop gets bigger, so the induced current circulates counterclockwise to make an out-of-page field: up the rod (from the bottom rail to the top rail). Check: \(I\vec L\times\vec B=(I\hat{\jmath}L)\times(-B\hat k)=-ILB\,\hat{\imath}\), a drag to the left.</p>`,
String.raw`<p><b>(b) Terminal speed: the drag balances \(F\).</b> The drag is \(ILB=\dfrac{B^2L^2v}{R}=0.0800v\). Setting it equal to \(F\): \(v_t=\dfrac{FR}{B^2L^2}=\dfrac{(1.20)(2.00)}{(0.800)^2(0.500)^2}=15.0\,\text{m/s}\).</p>`,
String.raw`<p><b>(c) Energy balance.</b> \(P_F=Fv_t=(1.20)(15.0)=18.0\,\text{W}\). The current is \(I=BLv_t/R=3.00\,\text{A}\), so \(I^2R=(3.00)^2(2.00)=18.0\,\text{W}\). They are equal: at constant speed all the pulling work becomes heat.</p>`,
String.raw`<p><b>(d) Newton's second law.</b> \(m\dfrac{dv}{dt}=F-\dfrac{B^2L^2}{R}v\). This has the RC form, with solution \(v=v_t(1-e^{-t/\tau})\) and \(\tau=\dfrac{mR}{B^2L^2}=\dfrac{(0.200)(2.00)}{0.160}=2.50\,\text{s}\). At \(t=2.50\,\text{s}=\tau\): \(v=15.0(1-e^{-1})=9.48\,\text{m/s}\).</p>`],
ans:String.raw`(a) \(\mathcal E=0.400v\), \(I=0.200v\), up the rod; (b) \(15.0\,\text{m/s}\); (c) both \(18.0\,\text{W}\); (d) \(v=15.0(1-e^{-t/2.50\,\text{s}})\), \(9.48\,\text{m/s}\)`},

{ref:"Mock final A · Q3",title:"A field that grows in a circle",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>Inside a circular region of radius \(R=4.00\,\text{cm}\) there is a uniform magnetic field into the page, increasing at \(dB/dt=0.500\,\text{T/s}\). Outside the region \(B=0\).</p>
<figure class="figure"><svg viewBox="0 0 240 200" role="img" aria-label="Circular region of increasing field into the page, with a concentric ring inside">
<circle class="zl" cx="120" cy="100" r="80"/><circle class="a" cx="120" cy="100" r="60"/>
<text x="113" y="64">&#215;</text><text x="113" y="104">&#215;</text><text x="113" y="144">&#215;</text><text x="73" y="104">&#215;</text><text x="153" y="104">&#215;</text>
<line class="m" x1="120" y1="100" x2="200" y2="100"/><text x="184" y="116">R</text><line class="m" x1="163" y1="58" x2="200" y2="30"/><text x="202" y="28">ring</text></svg><figcaption>The ring of radius 3.00 cm is concentric with the field region.</figcaption></figure>
<ol class="parts"><li>(3 points) Find the induced electric field at \(r=2.00\,\text{cm}\) from the centre.</li><li>(3 points) Find the induced electric field at \(r=10.0\,\text{cm}\), outside the region.</li><li>(4 points) A conducting ring of radius \(3.00\,\text{cm}\) and resistance \(0.0200\,\Omega\) is placed concentric with the region. Find the emf, the current, and its direction.</li></ol>`,
steps:[String.raw`<p><b>(a) Faraday's law on a circle.</b> By symmetry the induced \(\vec E\) circles the centre with constant size, so \(\oint\vec E\cdot d\vec l=E(2\pi r)=\dfrac{d\Phi_B}{dt}\) in magnitude. Inside, \(\Phi_B=B\pi r^2\), so \(E=\dfrac r2\dfrac{dB}{dt}=\dfrac{0.0200}{2}(0.500)=5.00\times10^{-3}\,\text{V/m}\). Its direction is the way an induced current would flow (Lenz, part c): counterclockwise.</p>`,
String.raw`<p><b>(b) Outside, the flux stops growing with r.</b> For \(r\gt R\), \(\Phi_B=B\pi R^2\), so \(E=\dfrac{R^2}{2r}\dfrac{dB}{dt}=\dfrac{(0.0400)^2}{2(0.100)}(0.500)=4.00\times10^{-3}\,\text{V/m}\). Also counterclockwise. There is an electric field where there is no magnetic field.</p>`,
String.raw`<p><b>(c) Emf and current.</b> \(\mathcal E=\pi r^2\dfrac{dB}{dt}=\pi(0.0300)^2(0.500)=1.41\times10^{-3}\,\text{V}\), and \(I=\dfrac{\mathcal E}{R_{\text{ring}}}=\dfrac{1.414\times10^{-3}}{0.0200}=7.07\times10^{-2}\,\text{A}\).</p>`,
String.raw`<p><b>(c) Direction by Lenz.</b> The flux into the page grows, so the ring's current makes a field out of the page inside it: counterclockwise.</p>`],
ans:String.raw`(a) \(5.00\times10^{-3}\,\text{V/m}\), counterclockwise; (b) \(4.00\times10^{-3}\,\text{V/m}\), counterclockwise; (c) \(1.41\times10^{-3}\,\text{V}\), \(7.07\times10^{-2}\,\text{A}\), counterclockwise`},

{ref:"Mock final A · Q4",title:"Build up a current, then hand it to a capacitor",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>An ideal \(9.00\,\text{V}\) battery, a \(15.0\,\Omega\) resistor and a \(0.300\,\text{H}\) inductor are connected in series by closing a switch at \(t=0\).</p>
<figure class="figure"><svg viewBox="0 0 320 180" role="img" aria-label="Series circuit of battery, switch, resistor and inductor">
<line class="s" x1="40" y1="85" x2="40" y2="30"/><line class="s" x1="40" y1="30" x2="80" y2="30"/><circle class="s" cx="82" cy="30" r="2.5"/><line class="s" x1="84" y1="29" x2="110" y2="16"/><circle class="s" cx="112" cy="30" r="2.5"/><text x="90" y="12">S</text>
<polyline class="s" points="114,30 140,30 143,22 149,38 155,22 161,38 167,22 173,38 176,30 260,30 260,60"/><text x="150" y="54">R</text>
<path class="s" d="M260,60 a8,8 0 0,1 0,16 a8,8 0 0,1 0,16 a8,8 0 0,1 0,16 a8,8 0 0,1 0,16"/><text x="276" y="96">L</text>
<polyline class="s" points="260,124 260,150 40,150 40,95"/>
<line class="s" x1="25" y1="85" x2="55" y2="85"/><line class="s" x1="32" y1="95" x2="48" y2="95"/><text x="60" y="82">+</text><text x="60" y="112">9.00 V</text></svg><figcaption>R and L in series with the battery.</figcaption></figure>
<ol class="parts"><li>(2 points) Find the time constant.</li><li>(3 points) Find the current at \(t=10.0\,\text{ms}\).</li><li>(2 points) Find \(di/dt\) and the voltage across the inductor just after the switch closes.</li><li>(2 points) Find the final current and the energy stored in the inductor.</li><li>(3 points) Once the current is steady, the inductor is suddenly disconnected from the battery and resistor and connected across an uncharged \(12.0\,\mu\text{F}\) capacitor. Find the angular frequency of the oscillation, the maximum charge on the capacitor, and how long after the switch-over the capacitor first reaches that charge.</li></ol>`,
steps:[String.raw`<p><b>(a) Time constant.</b> \(\tau=L/R=0.300/15.0=2.00\times10^{-2}\,\text{s}=20.0\,\text{ms}\).</p>`,
String.raw`<p><b>(b) Growth law.</b> \(i=\dfrac{\mathcal E}{R}(1-e^{-t/\tau})=0.600(1-e^{-0.500})=0.236\,\text{A}\).</p>`,
String.raw`<p><b>(c) At the first instant the current is still zero.</b> So the resistor has no voltage and the whole \(9.00\,\text{V}\) is across the inductor: \(\dfrac{di}{dt}=\dfrac{\mathcal E}{L}=\dfrac{9.00}{0.300}=30.0\,\text{A/s}\).</p>`,
String.raw`<p><b>(d) Steady state.</b> The inductor acts like a wire: \(I=\mathcal E/R=0.600\,\text{A}\), and \(U=\tfrac12LI^2=\tfrac12(0.300)(0.600)^2=5.40\times10^{-2}\,\text{J}\).</p>`,
String.raw`<p><b>(e) LC oscillation.</b> \(\omega=\dfrac1{\sqrt{LC}}=\dfrac1{\sqrt{(0.300)(12.0\times10^{-6})}}=527\,\text{rad/s}\). All the energy moves to the capacitor: \(\tfrac12LI^2=\dfrac{Q^2}{2C}\), so \(Q=I\sqrt{LC}=I/\omega=\dfrac{0.600}{527}=1.14\times10^{-3}\,\text{C}\). The current starts at its maximum and the charge at zero, so the charge peaks a quarter period later: \(t=\dfrac{\pi}{2\omega}=2.98\times10^{-3}\,\text{s}\).</p>`],
ans:String.raw`(a) \(20.0\,\text{ms}\); (b) \(0.236\,\text{A}\); (c) \(30.0\,\text{A/s}\), \(9.00\,\text{V}\); (d) \(0.600\,\text{A}\), \(5.40\times10^{-2}\,\text{J}\); (e) \(527\,\text{rad/s}\), \(1.14\times10^{-3}\,\text{C}\), \(2.98\,\text{ms}\)`},

{ref:"Mock final A · Q5",title:"A series L-R-C circuit on the mains",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A series circuit has \(R=40.0\,\Omega\), \(L=0.150\,\text{H}\) and \(C=25.0\,\mu\text{F}\), connected to a source of \(120\,\text{V}\) rms at \(60.0\,\text{Hz}\).</p>
<ol class="parts"><li>(3 points) Find \(X_L\), \(X_C\) and the impedance.</li><li>(3 points) Find the rms current and the phase angle. Does the current lead or lag the source voltage?</li><li>(3 points) Find the power factor and the average power delivered.</li><li>(3 points) Find the rms voltage across each of \(R\), \(L\) and \(C\). Their sum is far more than 120 V. Explain why that is not a contradiction.</li></ol>`,
steps:[String.raw`<p><b>(a) Reactances.</b> \(\omega=2\pi(60.0)=377\,\text{rad/s}\). \(X_L=\omega L=56.5\,\Omega\), \(X_C=\dfrac1{\omega C}=\dfrac1{(377)(25.0\times10^{-6})}=106\,\Omega\). \(Z=\sqrt{R^2+(X_L-X_C)^2}=\sqrt{40.0^2+(-49.6)^2}=63.7\,\Omega\).</p>`,
String.raw`<p><b>(b) Current and phase.</b> \(I_{\text{rms}}=\dfrac{120}{63.7}=1.88\,\text{A}\). \(\phi=\arctan\dfrac{X_L-X_C}{R}=\arctan\dfrac{-49.6}{40.0}=-51.1^\circ\). The circuit is capacitive (\(X_C\gt X_L\)), so the current leads the voltage by \(51.1^\circ\).</p>`,
String.raw`<p><b>(c) Power.</b> Power factor \(\cos\phi=R/Z=0.628\). \(P=I_{\text{rms}}^2R=(1.884)^2(40.0)=142\,\text{W}\). Only the resistor uses energy on average.</p>`,
String.raw`<p><b>(d) Element voltages.</b> Each is the same current times that element's resistance or reactance: \(V_R=(1.884)(40.0)=75.4\,\text{V}\), \(V_L=(1.884)(56.55)=107\,\text{V}\), \(V_C=(1.884)(106.1)=200\,\text{V}\) (all rms).</p>`,
String.raw`<p><b>(d) Why they don't add to 120 V.</b> The three voltages peak at different times: \(v_R\) is in phase with the current, \(v_L\) leads it by \(90^\circ\) and \(v_C\) lags it by \(90^\circ\). So they add as phasors, not as numbers. \(v_L\) and \(v_C\) point opposite ways and partly cancel:
\[\sqrt{V_R^2+(V_L-V_C)^2}=\sqrt{75.4^2+(107-200)^2}=120\,\text{V}\]
At every instant Kirchhoff's loop rule still holds: \(v_R+v_L+v_C=v\).</p>`],
ans:String.raw`(a) \(X_L=56.5\,\Omega\), \(X_C=106\,\Omega\), \(Z=63.7\,\Omega\); (b) \(1.88\,\text{A}\), \(\phi=-51.1^\circ\), current leads; (c) \(0.628\), \(142\,\text{W}\); (d) \(V_R=75.4\,\text{V}\), \(V_L=107\,\text{V}\), \(V_C=200\,\text{V}\); they add as phasors: \(\sqrt{V_R^2+(V_L-V_C)^2}=120\,\text{V}\)`},

{ref:"Mock final A · Q6",title:"Sunlight on a sail",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>Sunlight near the Earth has intensity \(1.40\,\text{kW/m}^2\). Treat it as a sinusoidal plane wave.</p>
<ol class="parts"><li>(3 points) Find the amplitudes \(E_{\max}\) and \(B_{\max}\).</li><li>(2 points) At one instant at some point, \(\vec E\) points in \(+y\) and \(\vec B\) points in \(-z\). Which way is the wave travelling?</li><li>(3 points) A flat, perfectly reflecting sail of area \(100\,\text{m}^2\) faces the Sun squarely. Find the radiation pressure and the force on it. How would the force change if the sail absorbed all the light instead?</li></ol>`,
steps:[String.raw`<p><b>(a) Intensity and amplitude.</b> \(I=\tfrac12c\epsilon_0E_{\max}^2\), so \(E_{\max}=\sqrt{\dfrac{2I}{c\epsilon_0}}=\sqrt{\dfrac{2(1400)}{(3.00\times10^8)(8.85\times10^{-12})}}=1.03\times10^3\,\text{V/m}\). Then \(B_{\max}=E_{\max}/c=\dfrac{1027}{3.00\times10^8}=3.42\times10^{-6}\,\text{T}\).</p>`,
String.raw`<p><b>(b) Direction of the Poynting vector.</b> The wave travels along \(\vec E\times\vec B\): \(\hat{\jmath}\times(-\hat k)=-\hat{\imath}\). It moves in \(-x\).</p>`,
String.raw`<p><b>(c) Reflection doubles the momentum change.</b> For a perfect reflector \(p_{\text{rad}}=\dfrac{2I}{c}=\dfrac{2(1400)}{3.00\times10^8}=9.33\times10^{-6}\,\text{Pa}\), so \(F=p_{\text{rad}}A=9.33\times10^{-4}\,\text{N}\). An absorber gets half: \(4.67\times10^{-4}\,\text{N}\). Tiny, but it never runs out of fuel.</p>`],
ans:String.raw`(a) \(1.03\times10^3\,\text{V/m}\), \(3.42\times10^{-6}\,\text{T}\); (b) \(-x\); (c) \(9.33\times10^{-6}\,\text{Pa}\), \(9.33\times10^{-4}\,\text{N}\); half as much if absorbing`},

{ref:"Mock final A · Q7",title:"From glass into water",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>Light travels inside a glass block (\(n=1.52\)) toward its flat bottom face, which is in contact with water (\(n=1.33\)).</p>
<figure class="figure"><svg viewBox="0 0 300 200" role="img" aria-label="Ray in glass hitting a horizontal glass-water boundary and bending away from the normal">
<rect class="z" x="20" y="20" width="260" height="80"/><line class="s" x1="20" y1="100" x2="280" y2="100"/><text x="176" y="40">glass, n = 1.52</text><text x="30" y="180">water, n = 1.33</text>
<line class="m" x1="150" y1="20" x2="150" y2="180"/>
<line class="a" x1="80" y1="30" x2="150" y2="100"/><path class="af" d="M150,100 l-9,-3 l6,-6 z"/>
<line class="a" x1="150" y1="100" x2="205" y2="140"/><text x="122" y="74">&#952;1</text><text x="160" y="140">&#952;2</text></svg><figcaption>The dashed line is the normal to the boundary.</figcaption></figure>
<ol class="parts"><li>(3 points) Find the critical angle for total internal reflection at this face.</li><li>(2 points) A ray hits the face at \(45.0^\circ\) to the normal. Find the angle of the refracted ray in the water.</li><li>(2 points) At what angle of incidence is the reflected light completely polarized? How is it polarized?</li><li>(3 points) Separately: unpolarized light of intensity \(I_0\) passes through three polarizers with axes at \(0^\circ\), \(30.0^\circ\) and \(90.0^\circ\). Find the intensity that comes out.</li></ol>`,
steps:[String.raw`<p><b>(a) Critical angle.</b> TIR is possible because the light goes from higher to lower \(n\). Refraction angle \(90^\circ\) gives \(\sin\theta_c=\dfrac{1.33}{1.52}=0.875\), so \(\theta_c=61.0^\circ\).</p>`,
String.raw`<p><b>(b) Snell's law.</b> \(\sin\theta_2=\dfrac{1.52\sin45.0^\circ}{1.33}=0.808\), so \(\theta_2=53.9^\circ\), bent away from the normal.</p>`,
String.raw`<p><b>(c) Brewster's angle.</b> \(\tan\theta_p=\dfrac{n_2}{n_1}=\dfrac{1.33}{1.52}\), so \(\theta_p=41.2^\circ\). The reflected light is polarized perpendicular to the plane of incidence (parallel to the surface).</p>`,
String.raw`<p><b>(d) Malus's law, one polarizer at a time.</b> The first halves unpolarized light: \(I_0/2\). The second is \(30.0^\circ\) from the first: times \(\cos^230.0^\circ=0.750\). The third is \(60.0^\circ\) from the second: times \(\cos^260.0^\circ=0.250\). Out: \(I=\dfrac{I_0}{2}(0.750)(0.250)=0.0938\,I_0\). Without the middle one, nothing would get through.</p>`],
ans:String.raw`(a) \(61.0^\circ\); (b) \(53.9^\circ\); (c) \(41.2^\circ\), polarized parallel to the surface; (d) \(0.0938\,I_0\)`},

{ref:"Mock final A · Q8",title:"Double slit with a diffraction envelope",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>Light of wavelength \(550\,\text{nm}\) falls on two slits, each \(a=0.0400\,\text{mm}\) wide, with centres \(d=0.200\,\text{mm}\) apart. The screen is \(2.00\,\text{m}\) away. Use small angles.</p>
<ol class="parts"><li>(2 points) Find the spacing between neighbouring bright fringes.</li><li>(2 points) Find the width of the central diffraction maximum on the screen.</li><li>(3 points) Which interference orders are missing? How many bright fringes lie inside the central diffraction maximum?</li><li>(3 points) Find the intensity at \(y=2.00\,\text{mm}\) from the centre, as a fraction of the central intensity.</li></ol>`,
steps:[String.raw`<p><b>(a) Two-slit spacing.</b> \(\Delta y=\dfrac{\lambda L}{d}=\dfrac{(550\times10^{-9})(2.00)}{0.200\times10^{-3}}=5.50\times10^{-3}\,\text{m}=5.50\,\text{mm}\).</p>`,
String.raw`<p><b>(b) Single-slit first zeros.</b> They sit at \(y=\pm\lambda L/a\), so the central maximum is \(\dfrac{2\lambda L}{a}=\dfrac{2(550\times10^{-9})(2.00)}{0.0400\times10^{-3}}=55.0\,\text{mm}\) wide.</p>`,
String.raw`<p><b>(c) Missing orders.</b> An interference maximum (\(d\sin\theta=m\lambda\)) falls on a diffraction zero (\(a\sin\theta=\lambda\)) when \(m=d/a=5\). So \(m=\pm5,\pm10,\dots\) are missing. Inside the central maximum are \(m=0,\pm1,\dots,\pm4\): nine bright fringes.</p>`,
String.raw`<p><b>(d) Multiply the two patterns.</b>
\[\frac I{I_0}=\cos^2\!\left(\frac{\pi dy}{\lambda L}\right)\left[\frac{\sin(\pi ay/\lambda L)}{\pi ay/\lambda L}\right]^2\]
Here \(\dfrac{\pi dy}{\lambda L}=1.142\,\text{rad}\), so \(\cos^2=0.173\); and \(\dfrac{\pi ay}{\lambda L}=0.228\,\text{rad}\), so the envelope factor is \(0.983\). \(I/I_0=0.170\).</p>`],
ans:String.raw`(a) \(5.50\,\text{mm}\); (b) \(55.0\,\text{mm}\); (c) \(m=\pm5,\pm10,\dots\) missing; 9 bright fringes; (d) \(0.170\)`},

{ref:"Mock final A · Q9",title:"A trip to a star",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A star is \(12.0\) light-years from Earth, measured in the Earth's frame. A ship travels there at a constant \(0.800c\). (Ignore acceleration and the motion of the Earth and the star.)</p>
<ol class="parts"><li>(2 points) How long does the trip take according to Earth clocks?</li><li>(3 points) How long does it take according to the ship's clock? Which is the proper time?</li><li>(2 points) How far is the star according to the crew, during the trip?</li><li>(3 points) On the way out the ship broadcasts at \(100\,\text{MHz}\) in its own frame. What frequency is received on Earth?</li></ol>`,
steps:[String.raw`<p><b>(a) Earth frame.</b> \(t=\dfrac{12.0\,\text{ly}}{0.800c}=15.0\,\text{y}\).</p>`,
String.raw`<p><b>(b) The ship's clock is present at both events.</b> Leaving Earth and reaching the star both happen at the ship, so the ship measures the proper time. \(\gamma=\dfrac1{\sqrt{1-0.800^2}}=1.67\), so \(\Delta t_0=\dfrac{15.0}{1.667}=9.00\,\text{y}\).</p>`,
String.raw`<p><b>(c) Length contraction.</b> The 12.0 ly is the proper length (Earth and star are at rest in that frame). The crew sees it contracted: \(L=\dfrac{12.0}{1.667}=7.20\,\text{ly}\). Check: \(7.20\,\text{ly}/0.800c=9.00\,\text{y}\), the same as (b).</p>`,
String.raw`<p><b>(d) Doppler for a receding source.</b> \(f=f_0\sqrt{\dfrac{1-\beta}{1+\beta}}=100\sqrt{\dfrac{0.200}{1.80}}=33.3\,\text{MHz}\).</p>`],
ans:String.raw`(a) \(15.0\,\text{y}\); (b) \(9.00\,\text{y}\), the ship's time is proper; (c) \(7.20\,\text{ly}\); (d) \(33.3\,\text{MHz}\)`},

{ref:"Mock final A · Q10",title:"Measuring one qubit",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A qubit is in the state \(|\psi\rangle=\dfrac1{\sqrt3}|0\rangle+\sqrt{\dfrac23}\,|1\rangle\). The Hadamard gate acts as \(H|0\rangle=\dfrac{|0\rangle+|1\rangle}{\sqrt2}\), \(H|1\rangle=\dfrac{|0\rangle-|1\rangle}{\sqrt2}\), and \(Z|0\rangle=|0\rangle\), \(Z|1\rangle=-|1\rangle\).</p>
<ol class="parts"><li>(2 points) If you measure \(|\psi\rangle\) in the computational basis, what are the probabilities of 0 and 1?</li><li>(3 points) Instead, apply \(H\) first, then measure. Find the new probabilities.</li><li>(1 point) Instead, apply \(Z\) first, then measure. Do the probabilities change? Why?</li><li>(2 points) You measure \(|\psi\rangle\) directly and get 1. You then apply \(H\) and measure again. What are the probabilities now?</li></ol>`,
steps:[String.raw`<p><b>(a) Born rule.</b> Probabilities are squared amplitudes: \(P(0)=\tfrac13=0.333\), \(P(1)=\tfrac23=0.667\). They add to 1.</p>`,
String.raw`<p><b>(b) Apply H to each part.</b>
\[H|\psi\rangle=\frac{\frac1{\sqrt3}+\sqrt{\frac23}}{\sqrt2}|0\rangle+\frac{\frac1{\sqrt3}-\sqrt{\frac23}}{\sqrt2}|1\rangle\]
The amplitudes are \(0.986\) and \(-0.169\). So \(P(0)=\dfrac{3+2\sqrt2}{6}=0.971\) and \(P(1)=\dfrac{3-2\sqrt2}{6}=0.0286\). The two paths to \(|0\rangle\) add, and the two paths to \(|1\rangle\) nearly cancel: interference.</p>`,
String.raw`<p><b>(c) A phase doesn't show in one measurement.</b> \(Z\) only flips the sign of the \(|1\rangle\) amplitude. Squaring removes the sign, so the probabilities stay \(\tfrac13\) and \(\tfrac23\). The phase would matter if another gate (like \(H\)) came before the measurement.</p>`,
String.raw`<p><b>(d) Measurement collapses the state.</b> After getting 1, the qubit is in \(|1\rangle\). Then \(H|1\rangle=\dfrac{|0\rangle-|1\rangle}{\sqrt2}\), so each outcome has probability \(\tfrac12\). The earlier superposition is gone.</p>`],
ans:String.raw`(a) \(\tfrac13\), \(\tfrac23\); (b) \(0.971\), \(0.0286\); (c) no, \(Z\) changes only a sign; (d) \(\tfrac12\) each`}
]},

"90.5":{
idea:String.raw`<p>A second full mock final on chapters 29 to 37 and quantum computing, with new setups throughout. Ten questions, 100 points, 120 minutes.</p>`,
body:String.raw`<p>Mock final B: two conceptual questions, then generators, inductance, resonance, waves, films, gratings and relativity. 100 points.</p>
<div class="w" data-w="timer" data-o='{"k":"fin-b","min":120,"title":"Timer for mock final B"}'></div>
<p>Start the timer, then press Continue to go to the questions. The timer keeps running while you work.</p>
<h3>The questions</h3>
<div class="tablewrap"><table class="t qtab"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>changing a double slit, half-covered lens (conceptual)</td><td>35.2, 36.2, 34.4</td></tr>
<tr><td>Q2</td><td>8</td><td>making a Bell state (conceptual)</td><td>38.4, 38.5</td></tr>
<tr><td>Q3</td><td>10</td><td>AC generator</td><td>29.2</td></tr>
<tr><td>Q4</td><td>10</td><td>displacement current in a charging capacitor</td><td>29.7</td></tr>
<tr><td>Q5</td><td>12</td><td>mutual and self-inductance of a solenoid</td><td>30.1, 30.2, 30.3</td></tr>
<tr><td>Q6</td><td>12</td><td>resonance, then a transformer</td><td>31.5, 31.6</td></tr>
<tr><td>Q7</td><td>8</td><td>radio waves: intensity, fields, standing waves</td><td>32.3, 32.4, 32.5</td></tr>
<tr><td>Q8</td><td>10</td><td>thin oil film and a coating</td><td>35.4</td></tr>
<tr><td>Q9</td><td>10</td><td>grating and the sodium doublet</td><td>36.5</td></tr>
<tr><td>Q10</td><td>12</td><td>Lorentz transformation, relativistic energy</td><td>37.5, 37.7, 37.8</td></tr></table></div>
<h3>After the timer stops</h3>
<p>Mark each question with the step by step solutions. Give yourself the points for a part only if your method and your number both match; give half if the setup is right but the arithmetic slips. For every lost point, write one line saying why (setup, sign or direction, algebra, or not knowing the idea), then redo that question two days later without looking.</p>`,
ptitle:"Paper",
problems:[
{ref:"Mock final B · Q1",title:"Changing the experiment",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A double-slit experiment with monochromatic light makes a pattern of evenly spaced bright fringes on a distant screen. Say what happens in each case and why.</p>
<ol class="parts"><li>(2 points) The whole apparatus is submerged in water (\(n=1.33\)).</li><li>(2 points) The slit separation is doubled, keeping everything else the same.</li><li>(2 points) One slit is covered.</li><li>(2 points) Separately: a thin converging lens of focal length \(10.0\,\text{cm}\) makes a sharp image, on a screen, of a small object \(15.0\,\text{cm}\) in front of it. How far behind the lens is the screen? The top half of the lens is then covered with card. What happens to the image?</li></ol>`,
steps:[String.raw`<p><b>(a) Shorter wavelength.</b> In water the wavelength is \(\lambda/n\), and the fringe spacing \(\lambda L/d\) shrinks by the same factor: the fringes move closer together, to \(1/1.33=0.752\) of their spacing.</p>`,
String.raw`<p><b>(b) Spacing goes as \(1/d\).</b> Doubling \(d\) halves the fringe spacing: twice as many fringes in the same width.</p>`,
String.raw`<p><b>(c) No second source, no two-slit interference.</b> The fine fringes disappear. What remains is the single-slit diffraction pattern of the open slit: a broad bright centre with weaker side maxima. (The intensity at the centre drops to a quarter, since the amplitude halves.)</p>`,
String.raw`<p><b>(d) Thin-lens equation, then think about rays.</b> \(\dfrac1{s'}=\dfrac1f-\dfrac1s=\dfrac1{10.0}-\dfrac1{15.0}\), so \(s'=30.0\,\text{cm}\) behind the lens: a real, inverted image with \(m=-s'/s=-2.00\). Covering half the lens does not cut off half the image. Every point of the object still sends rays through the open half, and those rays still meet at the same image point. So the whole image stays, same place and size, but only about half the light gets through: it is dimmer.</p>`],
ans:String.raw`(a) fringes closer, spacing times 0.752; (b) spacing halves; (c) fine fringes vanish, single-slit pattern remains; (d) \(30.0\,\text{cm}\) behind the lens; the whole image remains, same size and place, but dimmer (about half as bright)`},

{ref:"Mock final B · Q2",title:"Making a Bell state",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>Two qubits start in \(|00\rangle\) (write states as \(|q_0q_1\rangle\)). A Hadamard gate acts on \(q_0\), then a CNOT acts with \(q_0\) as control and \(q_1\) as target. Then both are measured.</p>
<figure class="figure"><svg viewBox="0 0 320 130" role="img" aria-label="Circuit: H on the top qubit, then a CNOT from top to bottom, then measurements">
<line class="s" x1="66" y1="40" x2="90" y2="40"/><line class="s" x1="120" y1="40" x2="230" y2="40"/><line class="s" x1="66" y1="100" x2="230" y2="100"/><text x="8" y="44">q0: |0&#10217;</text><text x="8" y="104">q1: |0&#10217;</text>
<rect class="s" x="90" y="25" width="30" height="30"/><text x="99" y="45">H</text>
<circle class="af" cx="170" cy="40" r="5"/><line class="s" x1="170" y1="40" x2="170" y2="112"/><circle class="s" cx="170" cy="100" r="12"/><line class="s" x1="158" y1="100" x2="182" y2="100"/>
<rect class="s" x="230" y="26" width="34" height="28"/><text x="237" y="45">M</text><rect class="s" x="230" y="86" width="34" height="28"/><text x="237" y="105">M</text></svg><figcaption>The dot on q0 is the control; the circled plus on q1 is the target.</figcaption></figure>
<ol class="parts"><li>(3 points) Write the two-qubit state after the H gate and after the CNOT.</li><li>(2 points) Give the probability of each measurement outcome 00, 01, 10, 11.</li><li>(1 point) If \(q_0\) is measured first and gives 1, what will \(q_1\) give?</li><li>(2 points) Show that the final state cannot be written as a product \((\alpha|0\rangle+\beta|1\rangle)(\gamma|0\rangle+\delta|1\rangle)\).</li></ol>`,
steps:[String.raw`<p><b>(a) After H on \(q_0\).</b> \(|0\rangle\to\dfrac{|0\rangle+|1\rangle}{\sqrt2}\), so the state is \(\dfrac{|00\rangle+|10\rangle}{\sqrt2}\).</p>`,
String.raw`<p><b>(a) After the CNOT.</b> It flips \(q_1\) only when \(q_0=1\): \(|00\rangle\) stays, \(|10\rangle\to|11\rangle\). The state is \(\dfrac{|00\rangle+|11\rangle}{\sqrt2}\), a Bell state.</p>`,
String.raw`<p><b>(b) Probabilities.</b> \(P(00)=P(11)=\tfrac12\), \(P(01)=P(10)=0\). Each qubit on its own looks like a fair coin, but the two always agree.</p>`,
String.raw`<p><b>(c) Perfect correlation.</b> Getting 1 for \(q_0\) leaves only the \(|11\rangle\) part, so \(q_1\) gives 1 with certainty.</p>`,
String.raw`<p><b>(d) No product fits.</b> Expanding, the product has amplitudes \(\alpha\gamma\) for \(|00\rangle\), \(\alpha\delta\) for \(|01\rangle\), \(\beta\gamma\) for \(|10\rangle\) and \(\beta\delta\) for \(|11\rangle\). We need \(\alpha\delta=0\) and \(\beta\gamma=0\), while \(\alpha\gamma=\beta\delta=1/\sqrt2\neq0\). But \(\alpha\gamma\neq0\) means \(\alpha\neq0\), so \(\delta=0\), which makes \(\beta\delta=0\): a contradiction. The state is entangled.</p>`],
ans:String.raw`(a) \(\tfrac{1}{\sqrt2}(|00\rangle+|10\rangle)\), then \(\tfrac{1}{\sqrt2}(|00\rangle+|11\rangle)\); (b) \(\tfrac12,0,0,\tfrac12\); (c) 1 with certainty; (d) the conditions contradict each other, so it is entangled`},

{ref:"Mock final B · Q3",title:"An AC generator",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A coil of 100 turns, each of area \(0.0200\,\text{m}^2\), spins at \(50.0\,\text{rev/s}\) about an axis perpendicular to a uniform field \(B=0.250\,\text{T}\). Its ends connect to a \(40.0\,\Omega\) resistor; the coil's own resistance is negligible. At \(t=0\) the plane of the coil is perpendicular to \(\vec B\).</p>
<ol class="parts"><li>(3 points) Write the flux through the coil and the emf as functions of time, and find the peak emf.</li><li>(3 points) Find the peak current and the average power delivered to the resistor.</li><li>(2 points) Find the largest torque that must be applied to keep the coil turning at constant speed.</li><li>(2 points) If the coil spins twice as fast, by what factors do the peak emf and the average power change?</li></ol>`,
steps:[String.raw`<p><b>(a) Flux and emf.</b> \(\omega=2\pi(50.0)=314\,\text{rad/s}\). \(\Phi_B=BA\cos\omega t\) per turn, so \(\mathcal E=-N\dfrac{d\Phi_B}{dt}=NBA\omega\sin\omega t\). Peak: \(\mathcal E_{\max}=(100)(0.250)(0.0200)(314.2)=157\,\text{V}\).</p>`,
String.raw`<p><b>(b) Current and power.</b> \(I_{\max}=\dfrac{157.1}{40.0}=3.93\,\text{A}\). Average power \(=\dfrac{\mathcal E_{\max}^2}{2R}=\dfrac{(157.08)^2}{80.0}=308\,\text{W}\) (the average of \(\sin^2\) is \(\tfrac12\)).</p>`,
String.raw`<p><b>(c) The applied torque balances the magnetic torque.</b> The current \(i=I_{\max}\sin\omega t\) in the field feels a torque \(NiAB\sin\omega t=NBAI_{\max}\sin^2\omega t\) that opposes the rotation (Lenz). It is largest when \(\sin\omega t=1\), with the coil's plane parallel to \(\vec B\): \(\tau_{\max}=NBAI_{\max}=(100)(0.250)(0.0200)(3.927)=1.96\,\text{N}\cdot\text{m}\). Check: \(\tau_{\max}\omega=(1.963)(314.2)=617\,\text{W}=\mathcal E_{\max}I_{\max}\), the peak electrical power.</p>`,
String.raw`<p><b>(d) Scaling.</b> \(\mathcal E_{\max}\propto\omega\): doubles. \(P\propto\mathcal E_{\max}^2\): four times as much.</p>`],
ans:String.raw`(a) \(\Phi_B=BA\cos\omega t\), \(\mathcal E=NBA\omega\sin\omega t\), \(157\,\text{V}\); (b) \(3.93\,\text{A}\), \(308\,\text{W}\); (c) \(1.96\,\text{N}\cdot\text{m}\); (d) emf doubles, power times 4`},

{ref:"Mock final B · Q4",title:"Between the plates of a charging capacitor",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A capacitor with circular plates of radius \(R=5.00\,\text{cm}\) and a small gap is being charged by a steady current \(i=2.00\,\text{A}\) in the wires. Ignore fringing.</p>
<figure class="figure"><svg viewBox="0 0 300 170" role="img" aria-label="Side view of a charging capacitor with a current in the wires and an Amperian circle between the plates">
<line class="s" x1="20" y1="85" x2="120" y2="85"/><path class="af" d="M80,85 l-8,-4 v8 z"/><text x="60" y="76">i</text>
<line class="s" x1="120" y1="25" x2="120" y2="145" stroke-width="3"/><line class="s" x1="160" y1="25" x2="160" y2="145" stroke-width="3"/>
<line class="s" x1="160" y1="85" x2="280" y2="85"/><path class="af" d="M240,85 l-8,-4 v8 z"/>
<ellipse class="a" cx="140" cy="85" rx="8" ry="30"/><text x="136" y="50">r</text><text x="96" y="160">plates, radius R</text></svg><figcaption>The ellipse is a circle of radius r between the plates, seen from the side.</figcaption></figure>
<ol class="parts"><li>(3 points) Find the rate \(dE/dt\) at which the field between the plates grows.</li><li>(3 points) Find the displacement current through a circle of radius \(r=2.00\,\text{cm}\) centred between the plates.</li><li>(2 points) Find the magnetic field at \(r=2.00\,\text{cm}\) between the plates.</li><li>(2 points) Find the magnetic field at \(r=10.0\,\text{cm}\) from the axis, still in the plane midway between the plates.</li></ol>`,
steps:[String.raw`<p><b>(a) Field grows with the charge.</b> \(E=\dfrac{q}{\epsilon_0\pi R^2}\), so \(\dfrac{dE}{dt}=\dfrac{i}{\epsilon_0\pi R^2}=\dfrac{2.00}{(8.85\times10^{-12})\pi(0.0500)^2}=2.88\times10^{13}\,\text{V/(m}\cdot\text{s)}\).</p>`,
String.raw`<p><b>(b) Displacement current.</b> \(i_D=\epsilon_0\dfrac{d\Phi_E}{dt}\). The circle catches the fraction \(r^2/R^2\) of the flux: \(i_D=i\dfrac{r^2}{R^2}=2.00\cdot\dfrac{4.00}{25.0}=0.320\,\text{A}\).</p>`,
String.raw`<p><b>(c) Ampere-Maxwell law.</b> \(B(2\pi r)=\mu_0i_D\), so \(B=\dfrac{\mu_0ir}{2\pi R^2}=\dfrac{(4\pi\times10^{-7})(2.00)(0.0200)}{2\pi(0.0500)^2}=3.20\times10^{-6}\,\text{T}\).</p>`,
String.raw`<p><b>(d) Outside the plates.</b> A circle of radius \(10.0\,\text{cm}\) catches all the flux, so \(i_D=i\) and \(B=\dfrac{\mu_0i}{2\pi r}=\dfrac{(4\pi\times10^{-7})(2.00)}{2\pi(0.100)}=4.00\times10^{-6}\,\text{T}\): the same as next to the wire.</p>`],
ans:String.raw`(a) \(2.88\times10^{13}\,\text{V/(m}\cdot\text{s)}\); (b) \(0.320\,\text{A}\); (c) \(3.20\times10^{-6}\,\text{T}\); (d) \(4.00\times10^{-6}\,\text{T}\)`},

{ref:"Mock final B · Q5",title:"A solenoid and a pickup coil",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A long solenoid has length \(0.500\,\text{m}\), radius \(2.00\,\text{cm}\) and \(1000\) turns. A short coil of \(50\) turns is wound tightly around its middle. Treat the solenoid's field as uniform inside and zero outside.</p>
<ol class="parts"><li>(3 points) Find the mutual inductance.</li><li>(3 points) The solenoid current falls steadily from \(4.00\,\text{A}\) to zero in \(20.0\,\text{ms}\). Find the emf induced in the coil. Relative to the solenoid current, which way does the induced current in the coil circulate?</li><li>(3 points) Find the solenoid's self-inductance and the energy stored when it carries \(4.00\,\text{A}\).</li><li>(3 points) Check (c) by computing the energy density inside the solenoid and multiplying by its volume.</li></ol>`,
steps:[String.raw`<p><b>(a) Flux through the coil from the solenoid.</b> \(B_1=\mu_0\dfrac{N_1}{\ell}i_1\), through area \(A=\pi(0.0200)^2=1.257\times10^{-3}\,\text{m}^2\). \(M=\dfrac{N_2B_1A}{i_1}=\dfrac{\mu_0N_1N_2A}{\ell}=\dfrac{(4\pi\times10^{-7})(1000)(50)(1.257\times10^{-3})}{0.500}=1.58\times10^{-4}\,\text{H}\).</p>`,
String.raw`<p><b>(b) Induced emf.</b> \(|\mathcal E_2|=M\left|\dfrac{di_1}{dt}\right|=(1.58\times10^{-4})\dfrac{4.00}{0.0200}=3.16\times10^{-2}\,\text{V}\). The flux is falling, so the coil's current tries to keep it up: it circulates in the same sense as the solenoid current.</p>`,
String.raw`<p><b>(c) Self-inductance.</b> \(L=\dfrac{\mu_0N_1^2A}{\ell}=\dfrac{(4\pi\times10^{-7})(1000)^2(1.257\times10^{-3})}{0.500}=3.16\times10^{-3}\,\text{H}\). Energy \(U=\tfrac12LI^2=\tfrac12(3.16\times10^{-3})(4.00)^2=2.53\times10^{-2}\,\text{J}\).</p>`,
String.raw`<p><b>(d) Energy density.</b> \(B=\mu_0nI=(4\pi\times10^{-7})(2000)(4.00)=1.005\times10^{-2}\,\text{T}\), \(u=\dfrac{B^2}{2\mu_0}=40.2\,\text{J/m}^3\). Volume \(\pi r^2\ell=6.28\times10^{-4}\,\text{m}^3\). \(U=uV=2.53\times10^{-2}\,\text{J}\), matching (c).</p>`],
ans:String.raw`(a) \(1.58\times10^{-4}\,\text{H}\); (b) \(3.16\times10^{-2}\,\text{V}\), same sense as the solenoid current; (c) \(3.16\times10^{-3}\,\text{H}\), \(2.53\times10^{-2}\,\text{J}\); (d) \(u=40.2\,\text{J/m}^3\), \(uV=2.53\times10^{-2}\,\text{J}\)`},

{ref:"Mock final B · Q6",title:"Resonance, and the transformer feeding it",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A series circuit has \(R=10.0\,\Omega\), \(L=50.0\,\text{mH}\) and \(C=2.00\,\mu\text{F}\), driven by a \(20.0\,\text{V}\) rms source whose frequency can be tuned.</p>
<ol class="parts"><li>(2 points) Find the resonant angular frequency.</li><li>(4 points) At resonance, find the rms current and the rms voltage across the inductor. How can it be bigger than the source voltage?</li><li>(3 points) The resistor is swapped for a \(20.0\,\Omega\) one. Find the new resonant angular frequency, and the rms current, the rms inductor voltage and the average power at resonance. What does a bigger \(R\) do to the shape of the resonance curve?</li><li>(3 points) With the original \(10.0\,\Omega\) resistor back in, the 20.0 V source is the secondary of an ideal transformer whose primary is on \(110\,\text{V}\) rms. Find the turns ratio \(N_1/N_2\) and the primary rms current when the circuit is at resonance.</li></ol>`,
steps:[String.raw`<p><b>(a) Resonance.</b> \(\omega_0=\dfrac1{\sqrt{LC}}=\dfrac1{\sqrt{(0.0500)(2.00\times10^{-6})}}=3.16\times10^3\,\text{rad/s}\).</p>`,
String.raw`<p><b>(b) At resonance \(Z=R\).</b> \(I_{\text{rms}}=20.0/10.0=2.00\,\text{A}\). \(X_L=\omega_0L=158\,\Omega\), so \(V_L=I X_L=316\,\text{V}\) rms. The capacitor has the same 316 V, but exactly out of phase with the inductor's, so the two cancel in the loop sum. Only the resistor's 20.0 V is left to match the source.</p>`,
String.raw`<p><b>(c) \(\omega_0\) doesn't involve R.</b> \(\omega_0=1/\sqrt{LC}\) is still \(3.16\times10^3\,\text{rad/s}\). At resonance \(Z=R=20.0\,\Omega\), so \(I_{\text{rms}}=20.0/20.0=1.00\,\text{A}\), \(V_L=IX_L=(1.00)(158)=158\,\text{V}\) and \(P=I_{\text{rms}}^2R=20.0\,\text{W}\) (it was 40.0 W).</p>`,
String.raw`<p><b>(c) Shape of the curve.</b> Far from resonance \(Z\approx|X_L-X_C|\), which doesn't depend on \(R\), so the current there hardly changes. Only the peak drops (from 2.00 A to 1.00 A). The resonance curve becomes lower and broader: a bigger resistance makes the circuit less selective, which is why a radio tuner needs a small \(R\).</p>`,
String.raw`<p><b>(d) Ideal transformer.</b> \(\dfrac{N_1}{N_2}=\dfrac{V_1}{V_2}=\dfrac{110}{20.0}=5.50\). Power in equals power out: \(I_1=\dfrac{V_2I_2}{V_1}=\dfrac{(20.0)(2.00)}{110}=0.364\,\text{A}\).</p>`],
ans:String.raw`(a) \(3.16\times10^3\,\text{rad/s}\); (b) \(2.00\,\text{A}\), \(316\,\text{V}\); the capacitor's voltage cancels it; (c) \(\omega_0\) unchanged, \(1.00\,\text{A}\), \(158\,\text{V}\), \(20.0\,\text{W}\); lower, broader peak; (d) \(5.50\), \(0.364\,\text{A}\)`},

{ref:"Mock final B · Q7",title:"A radio station",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A radio transmitter radiates \(50.0\,\text{kW}\) equally in all directions at \(100\,\text{MHz}\).</p>
<ol class="parts"><li>(3 points) Find the intensity \(10.0\,\text{km}\) away.</li><li>(3 points) Find \(E_{\max}\) and \(B_{\max}\) there.</li><li>(2 points) The wave reflects off a large metal wall and forms a standing wave. How far apart are neighbouring nodes of \(\vec E\)? Where are the nodes of \(\vec B\)?</li></ol>`,
steps:[String.raw`<p><b>(a) Spread over a sphere.</b> \(I=\dfrac{P}{4\pi r^2}=\dfrac{5.00\times10^4}{4\pi(1.00\times10^4)^2}=3.98\times10^{-5}\,\text{W/m}^2\).</p>`,
String.raw`<p><b>(b) Amplitudes.</b> \(E_{\max}=\sqrt{\dfrac{2I}{c\epsilon_0}}=\sqrt{\dfrac{2(3.98\times10^{-5})}{(3.00\times10^8)(8.85\times10^{-12})}}=0.173\,\text{V/m}\), and \(B_{\max}=E_{\max}/c=5.77\times10^{-10}\,\text{T}\).</p>`,
String.raw`<p><b>(c) Standing wave.</b> \(\lambda=c/f=3.00\,\text{m}\), and nodes of \(\vec E\) are \(\lambda/2=1.50\,\text{m}\) apart, with one at the metal surface (a conductor forces \(E_\parallel=0\)). The nodes of \(\vec B\) sit halfway between, at the antinodes of \(\vec E\), a quarter wavelength (\(0.750\,\text{m}\)) from each \(\vec E\) node.</p>`],
ans:String.raw`(a) \(3.98\times10^{-5}\,\text{W/m}^2\); (b) \(0.173\,\text{V/m}\), \(5.77\times10^{-10}\,\text{T}\); (c) \(1.50\,\text{m}\); \(\vec B\) nodes halfway between \(\vec E\) nodes`},

{ref:"Mock final B · Q8",title:"Oil on water, and a coated lens",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A film of oil (\(n=1.45\)) of thickness \(380\,\text{nm}\) floats on water (\(n=1.33\)). White light shines straight down on it, and you look at the reflected light. Take visible light as \(400\) to \(700\,\text{nm}\).</p>
<figure class="figure"><svg viewBox="0 0 300 170" role="img" aria-label="Air above, an oil layer, and water below; light reflects from both surfaces of the oil">
<text x="176" y="30">air, n = 1.00</text><rect class="z" x="20" y="60" width="260" height="40"/><line class="s" x1="20" y1="60" x2="280" y2="60"/><line class="s" x1="20" y1="100" x2="280" y2="100"/><text x="196" y="86">oil, n = 1.45</text><text x="20" y="140">water, n = 1.33</text>
<line class="a" x1="90" y1="15" x2="110" y2="60"/><line class="a" x1="110" y1="60" x2="130" y2="15"/><line class="a" x1="110" y1="60" x2="128" y2="100"/><line class="a" x1="128" y1="100" x2="146" y2="60"/><line class="a" x1="146" y1="60" x2="166" y2="15"/>
<text x="26" y="86">t = 380 nm</text></svg><figcaption>Rays are drawn slanted for clarity; the light actually arrives straight down.</figcaption></figure>
<ol class="parts"><li>(4 points) Which visible wavelengths are strongly reflected?</li><li>(3 points) Which visible wavelength is reflected most weakly? What colour does the film look?</li><li>(3 points) Separately: find the thinnest coating of MgF\(_2\) (\(n=1.38\)) on glass (\(n=1.52\)) that cancels reflected light of \(550\,\text{nm}\).</li></ol>`,
steps:[String.raw`<p><b>(a) Count the phase flips.</b> At the top (air to oil, low to high \(n\)) the reflection flips by half a wavelength. At the bottom (oil to water, high to low \(n\)) there is no flip. One flip, so bright reflection needs \(2nt=\left(m+\tfrac12\right)\lambda\). Here \(2nt=2(1.45)(380)=1102\,\text{nm}\).</p>`,
String.raw`<p><b>(a) Try orders.</b> \(m=0\): \(2204\,\text{nm}\); \(m=1\): \(735\,\text{nm}\) (just past red); \(m=2\): \(441\,\text{nm}\); \(m=3\): \(315\,\text{nm}\) (ultraviolet). The only strongly reflected visible wavelength is \(441\,\text{nm}\) (violet-blue).</p>`,
String.raw`<p><b>(b) Dark reflection.</b> With one flip, cancellation needs \(2nt=m\lambda\): \(m=2\) gives \(551\,\text{nm}\), and \(m=1\), \(m=3\) fall outside the visible range. Green is missing, blue-violet is strong, and deep red near the \(735\,\text{nm}\) order is still fairly strong, so the film looks violet to purple.</p>`,
String.raw`<p><b>(c) Coating on glass.</b> Air to MgF\(_2\) and MgF\(_2\) to glass both go low to high \(n\): two flips, which cancel. So destructive reflection needs \(2nt=\tfrac12\lambda\) for the thinnest film: \(t=\dfrac{\lambda}{4n}=\dfrac{550}{4(1.38)}=99.6\,\text{nm}\).</p>`],
ans:String.raw`(a) \(441\,\text{nm}\); (b) \(551\,\text{nm}\); it looks violet to purple; (c) \(99.6\,\text{nm}\)`},

{ref:"Mock final B · Q9",title:"Splitting the sodium doublet",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A diffraction grating has \(600\) lines per millimetre. Sodium light containing two close wavelengths, \(589.0\,\text{nm}\) and \(589.6\,\text{nm}\), falls on it at normal incidence.</p>
<ol class="parts"><li>(3 points) Find the angle of the first-order maximum for \(589.0\,\text{nm}\).</li><li>(2 points) What is the highest order that can be seen?</li><li>(3 points) In that highest order, find the angular separation of the two lines.</li><li>(2 points) What is the smallest number of illuminated lines needed to resolve the two wavelengths in that order?</li></ol>`,
steps:[String.raw`<p><b>(a) Grating equation.</b> \(d=\dfrac{1\,\text{mm}}{600}=1.667\,\mu\text{m}\). \(\sin\theta_1=\dfrac{\lambda}{d}=\dfrac{0.5890}{1.6667}=0.3534\), so \(\theta_1=20.7^\circ\).</p>`,
String.raw`<p><b>(b) Highest order.</b> \(\sin\theta\le1\) needs \(m\le d/\lambda=2.83\). So \(m=2\) is the highest.</p>`,
String.raw`<p><b>(c) Second order.</b> \(\theta=\arcsin\dfrac{2(589.0)}{1666.67}=44.975^\circ\) and \(\arcsin\dfrac{2(589.6)}{1666.67}=45.033^\circ\). The separation is \(0.0583^\circ\), or \(1.02\times10^{-3}\,\text{rad}\).</p>`,
String.raw`<p><b>(d) Resolving power.</b> Needed: \(R=\dfrac{\lambda}{\Delta\lambda}=\dfrac{589.3}{0.6}=982.2\) (using the average wavelength). For a grating \(R=Nm\), so \(N=\dfrac{982.2}{2}=491.1\). \(N\) must be a whole number at least this big, so at least 492 lines must be lit to separate the two lines in second order.</p>`],
ans:String.raw`(a) \(20.7^\circ\); (b) \(m=2\); (c) \(0.0583^\circ\) (\(1.02\times10^{-3}\,\text{rad}\)); (d) 492 lines (\(N\ge491.1\))`},

{ref:"Mock final B · Q10",title:"Two events and a fast proton",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>Use \(c=3.00\times10^8\,\text{m/s}\) and \(m_p=1.67\times10^{-27}\,\text{kg}\).</p>
<ol class="parts"><li>(4 points) In frame S, event 1 happens at \(x=0\), \(t=0\) and event 2 at \(x=600\,\text{m}\), \(t=1.00\,\mu\text{s}\). Frame S′ moves at \(0.600c\) in \(+x\) (origins coincide at \(t=t'=0\)). Find \(x'\) and \(t'\) of event 2. Which event happens first in S′? Could event 1 have caused event 2?</li><li>(4 points) A proton has total energy equal to three times its rest energy. Find its speed and its kinetic energy.</li><li>(4 points) Find its momentum, and check that \(E^2=(pc)^2+(mc^2)^2\).</li></ol>`,
steps:[String.raw`<p><b>(a) Lorentz transformation.</b> \(\gamma=\dfrac1{\sqrt{1-0.600^2}}=1.25\), \(v=1.80\times10^8\,\text{m/s}\).
\[\begin{aligned}x'&=\gamma(x-vt)=1.25(600-180)=525\,\text{m}\\ t'&=\gamma\left(t-\frac{vx}{c^2}\right)=1.25\left(1.00-1.20\right)\mu\text{s}=-0.250\,\mu\text{s}\end{aligned}\]</p>`,
String.raw`<p><b>(a) Order and cause.</b> In S′ event 2 happens first (\(t'\lt0\)). In S, light covers only \(ct=300\,\text{m}\) in \(1.00\,\mu\text{s}\), less than the \(600\,\text{m}\) separation, so no signal could link them: the interval is spacelike. The order of spacelike events can flip between frames, so there is no contradiction. Event 1 cannot have caused event 2.</p>`,
String.raw`<p><b>(b) Speed from \(\gamma\).</b> \(E=\gamma mc^2=3mc^2\), so \(\gamma=3\) and \(\beta=\sqrt{1-1/9}=\dfrac{\sqrt8}{3}=0.943\): \(v=2.83\times10^8\,\text{m/s}\). Rest energy \(mc^2=(1.67\times10^{-27})(3.00\times10^8)^2=1.503\times10^{-10}\,\text{J}\), so \(K=(\gamma-1)mc^2=3.01\times10^{-10}\,\text{J}\).</p>`,
String.raw`<p><b>(c) Momentum.</b> \(p=\gamma mv=3(1.67\times10^{-27})(2.83\times10^8)=1.42\times10^{-18}\,\text{kg}\cdot\text{m/s}\). Check: \(pc=4.25\times10^{-10}\,\text{J}\), and \(\sqrt{(4.25\times10^{-10})^2+(1.50\times10^{-10})^2}=4.51\times10^{-10}\,\text{J}=3mc^2\). It matches.</p>`],
ans:String.raw`(a) \(x'=525\,\text{m}\), \(t'=-0.250\,\mu\text{s}\); event 2 first in S′; no causal link (spacelike); (b) \(2.83\times10^8\,\text{m/s}\), \(3.01\times10^{-10}\,\text{J}\); (c) \(1.42\times10^{-18}\,\text{kg}\cdot\text{m/s}\), \(\sqrt{(pc)^2+(mc^2)^2}=4.51\times10^{-10}\,\text{J}=3mc^2\)`}
]},

"90.6":{
idea:String.raw`<p>A third full mock midterm on chapters 21 to 28, with setups not used in A or B. Ten questions, 100 points, 120 minutes. Save it for last, after you have marked and redone A and B.</p>`,
body:String.raw`<p>Mock midterm C: two conceptual questions, then eight calculations from a charged dome to a wire inside a tube. 100 points.</p>
<div class="w" data-w="timer" data-o='{"k":"mid-c","min":120,"title":"Timer for mock midterm C"}'></div>
<p>Start the timer, then press Continue to go to the questions. The timer keeps running while you work.</p>
<h3>The questions</h3>
<div class="tablewrap"><table class="t qtab"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>two capacitors share a dielectric slab (conceptual)</td><td>24.2, 24.3, 24.4</td></tr>
<tr><td>Q2</td><td>8</td><td>a charge at the centre of a square (conceptual)</td><td>21.3, 22.3, 23.2</td></tr>
<tr><td>Q3</td><td>12</td><td>field and potential at the centre of a charged dome</td><td>21.5, 23.3</td></tr>
<tr><td>Q4</td><td>12</td><td>Gauss's law, slab with charge growing toward its faces</td><td>22.4, 23.3</td></tr>
<tr><td>Q5</td><td>10</td><td>two coaxial rings, plus and minus</td><td>21.5, 23.1, 23.3</td></tr>
<tr><td>Q6</td><td>10</td><td>a capacitive fuel gauge</td><td>24.1, 24.4, 24.5</td></tr>
<tr><td>Q7</td><td>14</td><td>resistor bridge with a capacitor, then discharge</td><td>26.2, 26.4</td></tr>
<tr><td>Q8</td><td>8</td><td>proton in parallel electric and magnetic fields</td><td>21.4, 27.4</td></tr>
<tr><td>Q9</td><td>8</td><td>wire bent at a right angle, force on an electron</td><td>27.1, 28.1, 28.3</td></tr>
<tr><td>Q10</td><td>10</td><td>Ampere's law, wire inside a tube with \(J\propto r\)</td><td>28.6, 28.7</td></tr></table></div>
<h3>After the timer stops</h3>
<p>Mark each question with the step by step solutions. Give yourself the points for a part only if your method and your number both match; give half if the setup is right but the arithmetic slips. For every lost point, write one line saying why (setup, sign or direction, algebra, or not knowing the idea), then redo that question two days later without looking.</p>`,
ptitle:"Paper",
problems:[
{ref:"Mock midterm C · Q1",title:"Two capacitors share a slab",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>Two identical air-filled parallel-plate capacitors, each of capacitance \(C\) and plate gap \(d\), are connected in parallel and charged by a battery to voltage \(V_0\). The battery is then disconnected. A slab with dielectric constant \(K=3.00\) is slid into capacitor 2 until it fills the gap completely. Capacitor 1 stays empty. Give each answer in terms of \(C\), \(V_0\) and \(d\), with a one-line reason.</p>
<figure class="figure"><svg viewBox="0 0 318 170" role="img" aria-label="Two parallel-plate capacitors connected in parallel by a top and a bottom wire; the second one is filled by a slab">
<line class="s" x1="50" y1="30" x2="250" y2="30"/><line class="s" x1="50" y1="140" x2="250" y2="140"/>
<line class="s" x1="100" y1="30" x2="100" y2="75"/><line class="s" x1="80" y1="75" x2="120" y2="75"/><line class="s" x1="80" y1="95" x2="120" y2="95"/><line class="s" x1="100" y1="95" x2="100" y2="140"/><text x="128" y="90">1</text>
<line class="s" x1="200" y1="30" x2="200" y2="75"/><rect class="zl" x="181" y="77" width="38" height="16"/><line class="s" x1="180" y1="75" x2="220" y2="75"/><line class="s" x1="180" y1="95" x2="220" y2="95"/><line class="s" x1="200" y1="95" x2="200" y2="140"/><text x="228" y="90">2 (slab, K)</text>
<text x="40" y="24">+</text><text x="40" y="156">&#8722;</text></svg><figcaption>The pair is isolated once the battery is removed; the slab goes into capacitor 2 only.</figcaption></figure>
<ol class="parts"><li>(2 points) Find the final voltage across the pair.</li><li>(2 points) Find the final charge on each capacitor. Which way did charge flow along the connecting wires?</li><li>(2 points) Compare the electric field in the gap of capacitor 1 with the field inside the slab. Did each go up or down?</li><li>(2 points) Find the total stored energy before and after. Is the slab pulled in or pushed out?</li></ol>`,
steps:[String.raw`<p><b>(a) Charge is conserved; the voltage is shared.</b> With the battery gone, the total charge stays \(Q_{\text{tot}}=2CV_0\). The capacitors are in parallel, so they end at one common voltage, with total capacitance \(C+KC=4C\):
\[V=\frac{2CV_0}{4C}=\frac{V_0}{2}\]</p>`,
String.raw`<p><b>(b) Split the charge.</b> \(Q_1=CV=\tfrac12CV_0\) (it had \(CV_0\)) and \(Q_2=KCV=\tfrac32CV_0\). The total is still \(2CV_0\). So \(\tfrac12CV_0\) moved from capacitor 1 to capacitor 2: along the top wire from the positive plate of 1 to the positive plate of 2. The slab's bound charge weakens the field in 2, its voltage drops, and charge flows in until the two voltages are equal again.</p>`,
String.raw`<p><b>(c) Same gap, same voltage, same field.</b> Both gaps have width \(d\) and voltage \(V_0/2\), so \(E=V/d=\dfrac{V_0}{2d}\) in both: equal, and each half of the starting value \(V_0/d\). Capacitor 2 holds three times the free charge, but the bound charge on the slab's faces cancels two thirds of its field.</p>`,
String.raw`<p><b>(d) Energy.</b> Before: \(U_0=2\cdot\tfrac12CV_0^2=CV_0^2\). After: \(U=\tfrac12(4C)\left(\dfrac{V_0}{2}\right)^2=\tfrac12CV_0^2\). The energy halves. An isolated system moves the way that lowers its energy, so the slab is pulled in (by the fringe field at the plate edges). The missing \(\tfrac12CV_0^2\) goes into work on the slab: kinetic energy, or work done on the hand that holds it back.</p>`],
ans:String.raw`(a) \(V_0/2\); (b) \(Q_1=\tfrac12CV_0\), \(Q_2=\tfrac32CV_0\); \(\tfrac12CV_0\) flows from 1 to 2; (c) equal, both \(V_0/(2d)\), half the original; (d) \(CV_0^2\) before, \(\tfrac12CV_0^2\) after; the slab is pulled in`,
hint:String.raw`Isolated means fixed total charge. In parallel the voltages are equal. Then \(E=V/d\) in each gap.`},

{ref:"Mock midterm C · Q2",title:"A charge at the centre of a square",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>Four equal point charges \(+q\) are fixed at the corners of a square of side \(s\) in the \(xy\)-plane, centred on the origin. A small positive test charge \(q_0\) is placed near the centre. Answer each part with a short reason.</p>
<figure class="figure"><svg viewBox="0 0 240 220" role="img" aria-label="Four positive charges at the corners of a square, a test charge at the centre, x and y axes through the centre">
<line class="m" x1="20" y1="100" x2="220" y2="100"/><line class="m" x1="120" y1="20" x2="120" y2="200"/><text x="224" y="104">x</text><text x="124" y="18">y</text>
<polyline class="m" points="60,40 180,40 180,160 60,160 60,40"/>
<circle class="wrf" cx="60" cy="40" r="9"/><text x="56" y="44">+</text><circle class="wrf" cx="180" cy="40" r="9"/><text x="176" y="44">+</text>
<circle class="wrf" cx="180" cy="160" r="9"/><text x="176" y="164">+</text><circle class="wrf" cx="60" cy="160" r="9"/><text x="56" y="164">+</text>
<circle class="af" cx="120" cy="100" r="4"/><text x="126" y="94">q0</text><text x="114" y="182">s</text></svg><figcaption>The \(z\)-axis points out of the page through the centre.</figcaption></figure>
<ol class="parts"><li>(2 points) What is the net force on \(q_0\) at the centre? Is the potential there zero? Find it (zero at infinity).</li><li>(2 points) \(q_0\) is nudged a small distance \(\delta\) in the plane, toward one corner. Is it pushed back to the centre or farther away?</li><li>(2 points) Instead, \(q_0\) is nudged a small distance along the \(z\)-axis, out of the plane. What happens?</li><li>(2 points) Use Gauss's law to explain why no arrangement of fixed charges can hold \(q_0\) in stable equilibrium in every direction at a point where there is no other charge.</li></ol>`,
steps:[String.raw`<p><b>(a) Symmetry for the force, a sum for the potential.</b> Opposite corners push equally in opposite directions, so \(\vec F=0\). The potential is a scalar sum with no cancelling: each corner is \(r_0=s/\sqrt2\) away, so
\[V=\frac{4kq}{s/\sqrt2}=\frac{4\sqrt2\,kq}{s}=5.66\,\frac{kq}{s}\]
Zero field does not mean zero potential.</p>`,
String.raw`<p><b>(b) Toward a corner, along the diagonal.</b> The near corner now pushes back harder than the far corner pushes forward; for small \(\delta\) this pair gives about \(\dfrac{4kqq_0\delta}{r_0^3}\) back toward the centre. The two side corners each push a little along the displacement, together \(\dfrac{2kqq_0\delta}{r_0^3}\) outward. The net force, \(\dfrac{2kqq_0\delta}{r_0^3}\), points back to the centre: stable in the plane. (Any in-plane direction gives the same.)</p>`,
String.raw`<p><b>(c) Out of the plane.</b> Each corner is now at \(\sqrt{r_0^2+z^2}\) and pushes with a \(z\)-component \(\dfrac{kqq_0z}{(r_0^2+z^2)^{3/2}}\approx\dfrac{kqq_0z}{r_0^3}\). All four point away from the plane, so the force is about \(\dfrac{4kqq_0z}{r_0^3}\) outward: \(q_0\) is pushed farther out along the axis. Unstable.</p>`,
String.raw`<p><b>(d) Gauss's law forbids a trap in empty space.</b> Stable in every direction would need the field around the point to point inward on every side. Then the flux through a small sphere around the point would be negative, which needs negative charge inside. There is no charge there, so the net flux is zero: wherever the field points inward, it must point outward somewhere else. Here the inward in-plane parts (\(2+2\)) exactly balance the outward \(z\) part (\(4\)). This result is called Earnshaw's theorem.</p>`],
ans:String.raw`(a) \(\vec F=0\); \(V=4\sqrt2\,kq/s\approx5.66\,kq/s\), not zero; (b) pushed back: stable in the plane; (c) pushed farther out: unstable along \(z\); (d) an all-round inward field would need net inward flux, hence negative charge at the point, but empty space has zero net flux`,
hint:String.raw`For small displacements, compare how much the near and far charges change their push. For (d), think about the flux through a tiny sphere around the centre.`},

{ref:"Mock midterm C · Q3",title:"A charged dome",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A thin plastic hemispherical shell (a dome) of radius \(R=0.150\,\text{m}\) carries charge \(Q=+4.00\,\text{nC}\) spread uniformly over its curved surface. Its open rim lies in the \(xy\)-plane and the dome bulges toward \(+z\). Point O is the centre of the rim circle.</p>
<figure class="figure"><svg viewBox="0 0 300 190" role="img" aria-label="Side view of a charged hemispherical dome over its open rim, with the z-axis through its centre O and one thin ring of the dome marked">
<line class="s" x1="150" y1="178" x2="150" y2="32"/><path class="af" d="M150,25 l-4,8 h8 z"/><text x="156" y="34">z</text>
<path class="a" d="M60,150 A90,90 0 0,1 240,150"/><line class="m" x1="60" y1="150" x2="240" y2="150"/>
<line class="m" x1="92" y1="81" x2="208" y2="81"/><line class="m" x1="150" y1="150" x2="208" y2="81"/><text x="184" y="124">R</text><text x="156" y="128">&#952;</text>
<text x="176" y="62">+</text><text x="118" y="62">+</text><text x="224" y="102">+</text><text x="70" y="102">+</text><text x="236" y="134">+</text><text x="56" y="134">+</text>
<circle class="af" cx="150" cy="150" r="3"/><text x="136" y="166">O</text></svg><figcaption>Side view: the arc is the dome, the dashed line its open rim. The short dashed chord is a thin ring of the dome at angle \(\theta\) from the \(z\)-axis.</figcaption></figure>
<ol class="parts"><li>(5 points) By adding up thin rings, find the electric field at O: magnitude and direction.</li><li>(3 points) Find the potential at O (zero at infinity).</li><li>(4 points) A proton is released from rest at O. Find its initial acceleration and its speed when it is far away.</li></ol>`,
steps:[String.raw`<p><b>(a) Slice the dome into rings.</b> The surface density is \(\sigma=\dfrac{Q}{2\pi R^2}=2.83\times10^{-8}\,\text{C/m}^2\). The ring at polar angle \(\theta\) has radius \(R\sin\theta\) and width \(R\,d\theta\), so \(dq=\sigma\,2\pi R^2\sin\theta\,d\theta\). Its centre is on the \(z\)-axis a height \(R\cos\theta\) above O, and every point of it is a distance \(R\) from O.</p>`,
String.raw`<p><b>(a) Use the on-axis field of a ring.</b> A ring's field on its axis is \(\dfrac{k\,dq\,(\text{axial distance})}{(\text{distance})^3}\), along the axis and away from a positive ring:
\[dE=\frac{k\,dq\,R\cos\theta}{R^3}\quad\text{toward }-z\]
The sideways parts cancel by symmetry. Add the rings:
\[E=\frac{2\pi k\sigma R^2}{R^2}\int_0^{\pi/2}\sin\theta\cos\theta\,d\theta=\pi k\sigma=\frac{kQ}{2R^2}\]</p>`,
String.raw`<p><b>(a) Numbers.</b> \(E=\dfrac{(8.99\times10^9)(4.00\times10^{-9})}{2(0.150)^2}=799\,\text{N/C}\), along \(-z\): away from the dome, out through its open side. Check: a full sphere gives zero at its centre, and the missing half would supply exactly \(799\,\text{N/C}\) along \(+z\).</p>`,
String.raw`<p><b>(b) Potential needs no integral.</b> Every bit of charge is at distance \(R\): \(V=\dfrac{kQ}{R}=\dfrac{(8.99\times10^9)(4.00\times10^{-9})}{0.150}=240\,\text{V}\).</p>`,
String.raw`<p><b>(c) Acceleration from the field.</b> \(a=\dfrac{eE}{m_p}=\dfrac{(1.60\times10^{-19})(799)}{1.67\times10^{-27}}=7.66\times10^{10}\,\text{m/s}^2\), along \(-z\). The proton leaves along the axis through the open rim and does not come back.</p>`,
String.raw`<p><b>(c) Speed from energy.</b> It falls from \(240\,\text{V}\) to \(0\): \(\tfrac12m_pv^2=eV\), so
\[v=\sqrt{\frac{2(1.60\times10^{-19})(239.7)}{1.67\times10^{-27}}}=2.14\times10^5\,\text{m/s}\]</p>`],
ans:String.raw`(a) \(E=kQ/(2R^2)=799\,\text{N/C}\), along \(-z\) (away from the dome); (b) \(240\,\text{V}\); (c) \(7.66\times10^{10}\,\text{m/s}^2\) along \(-z\), then \(2.14\times10^5\,\text{m/s}\) far away`,
hint:String.raw`Every point of the dome is exactly \(R\) from O, which makes both the ring field and the potential simple.`},

{ref:"Mock midterm C · Q4",title:"A slab with charge piled toward its faces",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A very large insulating slab fills the region \(-d\le x\le d\), with \(d=2.00\,\text{cm}\). Its charge density depends only on the distance from the central plane: \(\rho(x)=\rho_0\,(x/d)^2\), with \(\rho_0=3.00\,\mu\text{C/m}^3\). Use \(\epsilon_0=8.85\times10^{-12}\,\text{C}^2/(\text{N}\cdot\text{m}^2)\).</p>
<ol class="parts"><li>(4 points) Use Gauss's law to find \(E(x)\) inside the slab, for \(0\le x\le d\).</li><li>(2 points) Find \(E\) outside the slab, and the total charge per unit area of the slab.</li><li>(2 points) Evaluate \(E\) at \(x=1.00\,\text{cm}\) and outside.</li><li>(2 points) Find the potential difference \(V(0)-V(d)\).</li><li>(2 points) A narrow channel is drilled along the \(x\)-axis. An electron is released from rest at the face \(x=d\). How fast is it moving when it passes the central plane?</li></ol>`,
steps:[String.raw`<p><b>(a) Symmetry.</b> The slab is the same on both sides of \(x=0\), so \(\vec E\) is along \(\pm x\), zero on the central plane, pointing away from it (the charge is positive), with the same size at \(+x\) and \(-x\). Take a box with faces of area \(A\) at \(-x\) and \(+x\): the flux is \(2EA\), with none through the sides.</p>`,
String.raw`<p><b>(a) Enclosed charge needs an integral.</b>
\[q_{\text{enc}}=\int_{-x}^{x}\rho_0\frac{x'^2}{d^2}A\,dx'=\frac{2\rho_0Ax^3}{3d^2}\]
Gauss: \(2EA=\dfrac{q_{\text{enc}}}{\epsilon_0}\), so \(E=\dfrac{\rho_0x^3}{3\epsilon_0d^2}\), pointing away from the central plane.</p>`,
String.raw`<p><b>(b) Outside.</b> The box now holds all the charge between \(-d\) and \(d\): \(\sigma=\dfrac{2\rho_0d}{3}=\dfrac{2(3.00\times10^{-6})(0.0200)}{3}=4.00\times10^{-8}\,\text{C/m}^2\), and \(E=\dfrac{\sigma}{2\epsilon_0}=\dfrac{\rho_0d}{3\epsilon_0}\), uniform, like a sheet. The inside formula gives the same value at \(x=d\).</p>`,
String.raw`<p><b>(c) Numbers.</b>
\[\begin{aligned}E(1.00\,\text{cm})&=\frac{(3.00\times10^{-6})(0.0100)^3}{3(8.85\times10^{-12})(0.0200)^2}=282\,\text{N/C}\\ E_{\text{out}}&=\frac{(3.00\times10^{-6})(0.0200)}{3(8.85\times10^{-12})}=2.26\times10^3\,\text{N/C}\end{aligned}\]
Halfway in, the field is \((1/2)^3=1/8\) of its surface value.</p>`,
String.raw`<p><b>(d) Integrate the field.</b>
\[V(0)-V(d)=\int_0^d\frac{\rho_0x^3}{3\epsilon_0d^2}\,dx=\frac{\rho_0d^2}{12\epsilon_0}=\frac{(3.00\times10^{-6})(0.0200)^2}{12(8.85\times10^{-12})}=11.3\,\text{V}\]
The central plane is at the higher potential.</p>`,
String.raw`<p><b>(e) Energy.</b> A negative charge gains kinetic energy moving to higher potential: \(\tfrac12m_ev^2=e\,\Delta V=(1.60\times10^{-19})(11.30)=1.81\times10^{-18}\,\text{J}\), so \(v=\sqrt{\dfrac{2(1.81\times10^{-18})}{9.11\times10^{-31}}}=1.99\times10^6\,\text{m/s}\). It then slows on the other side and stops at \(x=-d\): it oscillates through the slab.</p>`],
ans:String.raw`(a) \(E=\rho_0x^3/(3\epsilon_0d^2)\), away from the central plane; (b) \(E=\rho_0d/(3\epsilon_0)\), \(\sigma=4.00\times10^{-8}\,\text{C/m}^2\); (c) \(282\,\text{N/C}\) and \(2.26\times10^3\,\text{N/C}\); (d) \(11.3\,\text{V}\); (e) \(1.99\times10^6\,\text{m/s}\)`,
hint:String.raw`Use a box that straddles the central plane symmetrically, so both faces have the same \(E\).`},

{ref:"Mock midterm C · Q5",title:"Two rings, plus and minus",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>Two thin rings of radius \(R=0.100\,\text{m}\) share the \(z\)-axis. Ring 1 lies in the plane \(z=0\) and carries \(+Q\); ring 2 lies in the plane \(z=d=0.240\,\text{m}\) and carries \(-Q\), with \(Q=5.00\,\text{nC}\) spread uniformly on each. O1 and O2 are the centres of the rings, and M is the midpoint between them.</p>
<figure class="figure"><svg viewBox="0 0 340 170" role="img" aria-label="Two rings seen edge-on on a common horizontal axis, positive on the left and negative on the right, with the centres and the midpoint marked">
<line class="s" x1="20" y1="90" x2="318" y2="90"/><path class="af" d="M325,90 l-8,-4 v8 z"/><text x="318" y="80">z</text>
<ellipse class="a" cx="90" cy="90" rx="12" ry="55"/><ellipse class="a" cx="250" cy="90" rx="12" ry="55"/>
<text x="78" y="26">+Q</text><text x="238" y="26">&#8722;Q</text>
<line class="m" x1="90" y1="90" x2="90" y2="35"/><text x="74" y="66">R</text>
<circle class="af" cx="90" cy="90" r="3"/><text x="80" y="108">O1</text><circle class="af" cx="170" cy="90" r="3"/><text x="165" y="108">M</text><circle class="af" cx="250" cy="90" r="3"/><text x="240" y="108">O2</text>
<line class="m" x1="90" y1="155" x2="250" y2="155"/><text x="166" y="168">d</text></svg><figcaption>The rings are seen edge-on; the axis through their centres is the \(z\)-axis.</figcaption></figure>
<ol class="parts"><li>(3 points) Find the potential at O1, at M and at O2.</li><li>(2 points) Find the electric field at O1: magnitude and direction.</li><li>(2 points) Find the electric field at M.</li><li>(3 points) An electron is released from rest at O2. Which way does it start to move, and how fast is it moving when it reaches O1?</li></ol>`,
steps:[String.raw`<p><b>(a) On-axis ring potential.</b> A ring gives \(\dfrac{kq}{\sqrt{R^2+z^2}}\) at axial distance \(z\). Here \(kQ=(8.99\times10^9)(5.00\times10^{-9})=44.95\,\text{V}\cdot\text{m}\) and \(\sqrt{R^2+d^2}=\sqrt{0.0100+0.0576}=0.260\,\text{m}\).
\[V(\text{O1})=kQ\left(\frac1{0.100}-\frac1{0.260}\right)=44.95(10.00-3.846)=277\,\text{V}\]
By symmetry \(V(\text{O2})=-277\,\text{V}\), and \(V(\text{M})=0\), since M is equally far from equal and opposite charges.</p>`,
String.raw`<p><b>(b) Only ring 2 contributes at O1.</b> A ring's field at its own centre is zero. Ring 2 gives
\[E=\frac{kQd}{(R^2+d^2)^{3/2}}=\frac{(44.95)(0.240)}{(0.260)^3}=614\,\text{N/C}\]
Ring 2 is negative, so the field points toward it: along \(+z\).</p>`,
String.raw`<p><b>(c) Both rings push the same way at M.</b> Each ring is \(0.120\,\text{m}\) away: \((R^2+0.120^2)^{3/2}=(0.1562)^3=3.81\times10^{-3}\,\text{m}^3\), so each gives \(\dfrac{(44.95)(0.120)}{3.81\times10^{-3}}=1.42\times10^3\,\text{N/C}\). Ring 1 (positive) pushes away from itself, along \(+z\); ring 2 (negative) pulls toward itself, also along \(+z\). Total \(2.83\times10^3\,\text{N/C}\) along \(+z\).</p>`,
String.raw`<p><b>(d) Direction.</b> At O2 only ring 1 contributes, and it pushes along \(+z\), so \(\vec E(\text{O2})\) is \(+z\) and the force on the electron, \(-e\vec E\), points along \(-z\): toward O1.</p>`,
String.raw`<p><b>(d) Speed from energy.</b> The field does work \(W=q\,[V(\text{O2})-V(\text{O1})]=(-e)(-276.6-276.6)=+8.85\times10^{-17}\,\text{J}\) (\(553\,\text{eV}\)). So \(v=\sqrt{\dfrac{2W}{m_e}}=\sqrt{\dfrac{2(8.85\times10^{-17})}{9.11\times10^{-31}}}=1.39\times10^7\,\text{m/s}\), under \(5\%\) of \(c\), so the classical formula is fine.</p>`],
ans:String.raw`(a) \(V(\text{O1})=277\,\text{V}\), \(V(\text{M})=0\), \(V(\text{O2})=-277\,\text{V}\); (b) \(614\,\text{N/C}\) along \(+z\); (c) \(2.83\times10^3\,\text{N/C}\) along \(+z\); (d) toward O1 (along \(-z\)), \(1.39\times10^7\,\text{m/s}\)`,
hint:String.raw`On the axis, a ring is just a set of charges all at the same distance \(\sqrt{R^2+z^2}\). For the electron, use \(W=q\,\Delta V\) with \(q=-e\).`},

{ref:"Mock midterm C · Q6",title:"A capacitive fuel gauge",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A fuel gauge is a vertical metal rod of radius \(a=2.00\,\text{mm}\) inside a coaxial metal tube of inner radius \(b=6.00\,\text{mm}\), both of length \(L=0.400\,\text{m}\). Fuel with dielectric constant \(K=2.00\) fills the gap between them up to height \(h\); above it is air. Ignore edge effects.</p>
<figure class="figure"><svg viewBox="0 -6 230 226" role="img" aria-label="A vertical rod inside a tube, with fuel filling the bottom part of the gap up to height h">
<rect class="zl" x="71" y="120" width="78" height="80"/>
<line class="s" x1="70" y1="20" x2="70" y2="200"/><line class="s" x1="150" y1="20" x2="150" y2="200"/>
<rect class="s" x="105" y="15" width="10" height="185"/>
<text x="158" y="70">air</text><text x="156" y="150">fuel,</text><text x="156" y="166">K</text>
<line class="m" x1="196" y1="120" x2="196" y2="200"/><text x="202" y="164">h</text>
<text x="118" y="12" text-anchor="start">rod (a)</text><text x="10" y="70">tube (b)</text></svg><figcaption>Side view: the shaded part of the gap holds fuel.</figcaption></figure>
<ol class="parts"><li>(2 points) Find the capacitance when the gauge is empty and when it is full.</li><li>(3 points) Show that \(C(h)=\dfrac{2\pi\epsilon_0\,[Kh+(L-h)]}{\ln(b/a)}\), and find \(h\) when the gauge reads \(C=32.0\,\text{pF}\).</li><li>(2 points) At that level, with \(9.00\,\text{V}\) across the gauge, find the charge and the stored energy.</li><li>(3 points) Compare the electric field just outside the rod in the wet part and in the dry part, and the free charge per unit length on the rod in each part.</li></ol>`,
steps:[String.raw`<p><b>(a) Coaxial capacitor.</b> \(C=\dfrac{2\pi\epsilon_0L}{\ln(b/a)}\) with \(\ln3=1.0986\):
\[C_{\text{empty}}=\frac{2\pi(8.85\times10^{-12})(0.400)}{1.0986}=2.02\times10^{-11}\,\text{F}=20.2\,\text{pF}\]
Full, every bit of gap has \(K=2.00\): \(C_{\text{full}}=40.5\,\text{pF}\).</p>`,
String.raw`<p><b>(b) The wet and dry parts are in parallel.</b> They share the same two conductors, so the same voltage. The wet length \(h\) gives \(\dfrac{2\pi\epsilon_0Kh}{\ln(b/a)}\) and the dry length \(\dfrac{2\pi\epsilon_0(L-h)}{\ln(b/a)}\); parallel capacitances add, which gives the formula. \(C\) rises linearly with \(h\), at \(\dfrac{2\pi\epsilon_0(K-1)}{\ln(b/a)}=50.6\,\text{pF/m}\). So
\[h=\frac{32.0-20.25}{50.6}\,\text{m}=0.232\,\text{m}\]</p>`,
String.raw`<p><b>(c) Charge and energy.</b> \(Q=CV=(32.0\times10^{-12})(9.00)=2.88\times10^{-10}\,\text{C}\), \(U=\tfrac12CV^2=\tfrac12(32.0\times10^{-12})(9.00)^2=1.30\times10^{-9}\,\text{J}\).</p>`,
String.raw`<p><b>(d) Same voltage, same geometry, same field.</b> In both parts \(E(r)=\dfrac{V}{r\ln(b/a)}\), so just outside the rod \(E=\dfrac{9.00}{(0.00200)(1.0986)}=4.10\times10^3\,\text{V/m}\), wet or dry. The free charge is not the same: dry, \(\lambda=\dfrac{2\pi\epsilon_0V}{\ln(b/a)}=4.56\times10^{-10}\,\text{C/m}\); wet, \(K\) times that, \(9.11\times10^{-10}\,\text{C/m}\). The extra free charge in the wet part is partly cancelled by bound charge on the fuel next to the rod, so the field comes out equal.</p>`],
ans:String.raw`(a) \(20.2\,\text{pF}\) empty, \(40.5\,\text{pF}\) full; (b) wet and dry parts in parallel; \(h=0.232\,\text{m}\); (c) \(2.88\times10^{-10}\,\text{C}\), \(1.30\times10^{-9}\,\text{J}\); (d) same \(E=4.10\times10^3\,\text{V/m}\) in both; \(\lambda=4.56\times10^{-10}\,\text{C/m}\) dry, \(9.11\times10^{-10}\,\text{C/m}\) wet`,
hint:String.raw`Split the gauge into a wet capacitor and a dry capacitor. Are they in series or in parallel?`},

{ref:"Mock midterm C · Q7",title:"A bridge with a capacitor",size:"Exam question",pts:"14 points",mock:true,
q:String.raw`<p>In the circuit below the battery has emf \(\mathcal E=24.0\,\text{V}\) and internal resistance \(r=1.00\,\text{k}\Omega\). \(R_1=2.00\,\text{k}\Omega\), \(R_2=6.00\,\text{k}\Omega\), \(R_3=R_4=4.00\,\text{k}\Omega\) and \(C=5.00\,\mu\text{F}\). Switch S has been closed for a long time.</p>
<figure class="figure"><svg viewBox="0 0 360 220" role="img" aria-label="A battery with internal resistance and a switch feeds two branches, R1 over R2 and R3 over R4; a capacitor joins the midpoints a and b">
<line class="s" x1="40" y1="30" x2="300" y2="30"/><line class="s" x1="40" y1="190" x2="300" y2="190"/>
<line class="s" x1="40" y1="30" x2="40" y2="48"/><circle class="s" cx="40" cy="52" r="3"/><circle class="s" cx="40" cy="74" r="3"/><line class="s" x1="40" y1="55" x2="40" y2="71"/><text x="48" y="68">S</text>
<line class="s" x1="40" y1="77" x2="40" y2="100"/><line class="s" x1="25" y1="100" x2="55" y2="100"/><line class="s" x1="32" y1="110" x2="48" y2="110"/><text x="58" y="98">+</text><text x="60" y="114">&#8496;</text>
<polyline class="s" points="40,110 40,128 32,132 48,138 32,144 48,150 32,156 40,160 40,190"/><text x="52" y="150">r</text>
<polyline class="s" points="150,30 150,48 142,52 158,58 142,64 158,70 142,76 150,80 150,110"/><text x="162" y="68">R1</text>
<polyline class="s" points="150,110 150,138 142,142 158,148 142,154 158,160 142,166 150,170 150,190"/><text x="162" y="158">R2</text>
<polyline class="s" points="270,30 270,48 262,52 278,58 262,64 278,70 262,76 270,80 270,110"/><text x="282" y="68">R3</text>
<polyline class="s" points="270,110 270,138 262,142 278,148 262,154 278,160 262,166 270,170 270,190"/><text x="282" y="158">R4</text>
<line class="s" x1="150" y1="110" x2="205" y2="110"/><line class="s" x1="205" y1="97" x2="205" y2="123"/><line class="s" x1="215" y1="97" x2="215" y2="123"/><line class="s" x1="215" y1="110" x2="270" y2="110"/><text x="204" y="90">C</text>
<circle class="af" cx="150" cy="110" r="3"/><text x="132" y="106">a</text><circle class="af" cx="270" cy="110" r="3"/><text x="282" y="114">b</text></svg><figcaption>The capacitor joins the midpoint a of the left branch to the midpoint b of the right branch.</figcaption></figure>
<ol class="parts"><li>(4 points) Find the current through the battery and through each resistor, and the battery's terminal voltage.</li><li>(3 points) Find \(V_a-V_b\), the charge on the capacitor, and which plate is positive.</li><li>(4 points) At \(t=0\) switch S is opened. Find the time constant of the discharge and the charge on the capacitor at \(t=20.0\,\text{ms}\).</li><li>(3 points) Just after S opens, find the current in \(R_2\) and in \(R_1\), and say whether each has the same direction as before. How much thermal energy is produced from then on?</li></ol>`,
steps:[String.raw`<p><b>(a) A charged capacitor carries no current.</b> After a long time, ignore the capacitor branch. Each side is \(8.00\,\text{k}\Omega\), and the two sides in parallel give \(4.00\,\text{k}\Omega\). So \(I=\dfrac{24.0}{1.00+4.00}\,\text{mA}=4.80\,\text{mA}\), and the terminal voltage is \(24.0-(4.80\,\text{mA})(1.00\,\text{k}\Omega)=19.2\,\text{V}\).</p>`,
String.raw`<p><b>(a) Split between the branches.</b> Each side has \(19.2\,\text{V}\) across \(8.00\,\text{k}\Omega\): \(2.40\,\text{mA}\), flowing down through \(R_1\) then \(R_2\), and down through \(R_3\) then \(R_4\). Junction check: \(2.40+2.40=4.80\,\text{mA}\).</p>`,
String.raw`<p><b>(b) Potentials measured from the bottom wire.</b> \(V_a=(2.40\,\text{mA})(6.00\,\text{k}\Omega)=14.4\,\text{V}\) and \(V_b=(2.40\,\text{mA})(4.00\,\text{k}\Omega)=9.60\,\text{V}\). So \(V_a-V_b=4.80\,\text{V}\), \(Q=CV=(5.00\,\mu\text{F})(4.80\,\text{V})=24.0\,\mu\text{C}\), and the plate at a is positive.</p>`,
String.raw`<p><b>(c) What the capacitor sees.</b> With S open the battery is out of the circuit. Between a and b there are two paths: through \(R_1\) and \(R_3\) via the top wire (\(6.00\,\text{k}\Omega\)) and through \(R_2\) and \(R_4\) via the bottom wire (\(10.0\,\text{k}\Omega\)). In parallel: \(\dfrac{(6.00)(10.0)}{16.0}=3.75\,\text{k}\Omega\). So \(\tau=(3.75\times10^3)(5.00\times10^{-6})=18.75\,\text{ms}\), which is \(18.8\,\text{ms}\).</p>`,
String.raw`<p><b>(c) Exponential decay.</b> \(q=Q_0e^{-t/\tau}=(24.0\,\mu\text{C})\,e^{-20.0/18.75}=(24.0)(0.344)=8.26\,\mu\text{C}\).</p>`,
String.raw`<p><b>(d) Initial currents.</b> \(V_C=4.80\,\text{V}\) drives \(\dfrac{4.80}{10.0\,\text{k}\Omega}=0.480\,\text{mA}\) from a down through \(R_2\) (same direction as before) and up through \(R_4\) (reversed), and \(\dfrac{4.80}{6.00\,\text{k}\Omega}=0.800\,\text{mA}\) from a up through \(R_1\) (reversed) and down through \(R_3\) (same). Total \(1.28\,\text{mA}=4.80/3.75\,\text{k}\Omega\). All the stored energy becomes heat: \(\tfrac12CV^2=\tfrac12(5.00\times10^{-6})(4.80)^2=5.76\times10^{-5}\,\text{J}\).</p>`],
ans:String.raw`(a) \(4.80\,\text{mA}\) through the battery, \(2.40\,\text{mA}\) through each resistor, terminal voltage \(19.2\,\text{V}\); (b) \(4.80\,\text{V}\), \(24.0\,\mu\text{C}\), plate at a positive; (c) \(\tau=18.8\,\text{ms}\), \(8.26\,\mu\text{C}\); (d) \(0.480\,\text{mA}\) in \(R_2\) (same direction), \(0.800\,\text{mA}\) in \(R_1\) (reversed); \(5.76\times10^{-5}\,\text{J}\)`,
hint:String.raw`In steady state the capacitor branch is open. After S opens, find the resistance between a and b with the battery branch gone.`},

{ref:"Mock midterm C · Q8",title:"A proton in parallel fields",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>In a region of space a uniform electric field \(E=2.00\times10^4\,\text{V/m}\) and a uniform magnetic field \(B=0.200\,\text{T}\) both point along \(+z\). A proton enters at the origin with velocity \(v_0=4.00\times10^5\,\text{m/s}\) along \(+x\). Ignore gravity.</p>
<ol class="parts"><li>(2 points) Seen from above (looking down the \(z\)-axis), the proton moves in a circle. Find its radius, and say whether it goes clockwise or counterclockwise as seen from \(+z\).</li><li>(2 points) Does the electric field change the radius or the period of this circle? Explain.</li><li>(2 points) How far along \(z\) has the proton moved after one full turn?</li><li>(2 points) Find its speed after one full turn, and check it with the work done by the electric field.</li></ol>`,
steps:[String.raw`<p><b>(a) Only the motion across \(\vec B\) curves.</b> The velocity in the \(xy\)-plane has size \(v_0\), so
\[r=\frac{m_pv_0}{eB}=\frac{(1.67\times10^{-27})(4.00\times10^5)}{(1.60\times10^{-19})(0.200)}=2.09\times10^{-2}\,\text{m}\]
The first force is \(e\vec v\times\vec B\propto\hat{\imath}\times\hat k=-\hat{\jmath}\): the proton heading along \(+x\) turns toward \(-y\), to its right. Seen from \(+z\) that is clockwise.</p>`,
String.raw`<p><b>(b) The two fields act on different components.</b> \(\vec E\) is along \(z\), so it changes only \(v_z\). The magnetic force is perpendicular to \(\vec B\), so it has no \(z\)-part and doesn't change \(v_z\); it only turns the \(xy\) velocity, keeping its size \(v_0\). So the radius \(m_pv_0/(eB)\) and the period \(T=2\pi m_p/(eB)=3.28\times10^{-7}\,\text{s}\) both stay the same. The path is a helix whose turns get farther apart.</p>`,
String.raw`<p><b>(c) Uniform acceleration along \(z\).</b> \(a_z=\dfrac{eE}{m_p}=\dfrac{(1.60\times10^{-19})(2.00\times10^4)}{1.67\times10^{-27}}=1.92\times10^{12}\,\text{m/s}^2\). After one period: \(z=\tfrac12a_zT^2=\tfrac12(1.916\times10^{12})(3.279\times10^{-7})^2=0.103\,\text{m}\).</p>`,
String.raw`<p><b>(d) Speed and energy.</b> \(v_z=a_zT=6.28\times10^5\,\text{m/s}\), so \(v=\sqrt{v_0^2+v_z^2}=7.45\times10^5\,\text{m/s}\). Check: only \(\vec E\) does work, \(eEz=(1.60\times10^{-19})(2.00\times10^4)(0.1030)=3.30\times10^{-16}\,\text{J}\), and \(\tfrac12m_p(v^2-v_0^2)=3.30\times10^{-16}\,\text{J}\). They agree.</p>`],
ans:String.raw`(a) \(r=2.09\,\text{cm}\), clockwise seen from \(+z\); (b) neither: \(E\) changes only \(v_z\), and \(r\), \(T=3.28\times10^{-7}\,\text{s}\) depend only on the \(xy\) speed; (c) \(0.103\,\text{m}\); (d) \(7.45\times10^5\,\text{m/s}\), and \(\Delta K=eEz=3.30\times10^{-16}\,\text{J}\)`,
hint:String.raw`Split the motion: circle in the \(xy\)-plane, constant acceleration along \(z\). The magnetic force does no work.`},

{ref:"Mock midterm C · Q9",title:"A wire bent at a right angle",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A long wire carries \(I=8.00\,\text{A}\). It runs along the \(y\)-axis from far away down to the origin, turns through a right angle, and runs along the \(x\)-axis out to far away. Point P is at \((a,\,a)\) with \(a=5.00\,\text{cm}\), inside the corner.</p>
<figure class="figure"><svg viewBox="0 0 260 220" role="img" aria-label="A wire coming down the y-axis to the origin and leaving along the x-axis, with point P inside the corner">
<line class="a" x1="50" y1="15" x2="50" y2="180"/><line class="a" x1="50" y1="180" x2="245" y2="180"/>
<path class="af" d="M50,108 l-4,-8 h8 z"/><path class="af" d="M162,180 l-8,-4 v8 z"/><text x="30" y="104">I</text><text x="154" y="198">I</text>
<line class="m" x1="130" y1="100" x2="130" y2="180"/><line class="m" x1="50" y1="100" x2="130" y2="100"/><text x="136" y="144">a</text><text x="86" y="94">a</text>
<circle class="af" cx="130" cy="100" r="3"/><text x="136" y="96">P</text><text x="34" y="196">O</text><text x="236" y="200">x</text><text x="56" y="22">y</text></svg><figcaption>The current comes down the \(y\)-axis and leaves along the \(x\)-axis.</figcaption></figure>
<ol class="parts"><li>(2 points) Find the direction of the field at P due to each straight part.</li><li>(4 points) Find the magnitude of \(\vec B\) at P. Compare it with the field at distance \(a\) from an infinitely long straight wire.</li><li>(2 points) An electron passes through P moving at \(2.00\times10^6\,\text{m/s}\) along \(+x\). Find the magnetic force on it: magnitude and direction.</li></ol>`,
steps:[String.raw`<p><b>(a) Right-hand rule for each part.</b> Along the \(x\)-axis the current flows along \(+x\) and P is on the \(+y\) side: \(d\vec l\times\hat r\propto\hat{\imath}\times\hat{\jmath}=+\hat k\), out of the page. Along the \(y\)-axis the current flows along \(-y\) and P is on the \(+x\) side: \((-\hat{\jmath})\times\hat{\imath}=+\hat k\), also out of the page. The two parts add.</p>`,
String.raw`<p><b>(b) Field of a straight segment.</b> For a straight wire at perpendicular distance \(a\), \(B=\dfrac{\mu_0I}{4\pi a}(\sin\theta_1+\sin\theta_2)\), where \(\theta_1,\theta_2\) are the angles from the perpendicular to the two ends. For the \(x\)-axis part the foot of the perpendicular is at \((a,0)\); the corner is at \(\theta_1=45^\circ\) and the far end at \(\theta_2=90^\circ\). So each part gives \(\dfrac{\mu_0I}{4\pi a}\left(1+\dfrac1{\sqrt2}\right)\), and by symmetry the \(y\)-axis part gives the same.</p>`,
String.raw`<p><b>(b) Add and compare.</b>
\[B=\frac{\mu_0I}{2\pi a}\left(1+\frac1{\sqrt2}\right)=\frac{(2.00\times10^{-7})(8.00)}{0.0500}(1.707)=5.46\times10^{-5}\,\text{T}\]
out of the page. A long straight wire would give \(\dfrac{\mu_0I}{2\pi a}=3.20\times10^{-5}\,\text{T}\); the corner field is \(1.71\) times larger, because P gets a share from both legs.</p>`,
String.raw`<p><b>(c) Force on the electron.</b> \(\vec F=(-e)\vec v\times\vec B\), with \(\hat{\imath}\times\hat k=-\hat{\jmath}\), so \(\vec F\) points along \(+\hat{\jmath}\). Its size is \(evB=(1.60\times10^{-19})(2.00\times10^6)(5.46\times10^{-5})=1.75\times10^{-17}\,\text{N}\), along \(+y\), away from the \(x\)-axis part of the wire.</p>`],
ans:String.raw`(a) both out of the page; (b) \(5.46\times10^{-5}\,\text{T}\), \(1.71\) times the long-wire value \(3.20\times10^{-5}\,\text{T}\); (c) \(1.75\times10^{-17}\,\text{N}\) along \(+y\)`,
hint:String.raw`Each leg is a semi-infinite wire whose near end is at \(45^\circ\) as seen from P.`},

{ref:"Mock midterm C · Q10",title:"A wire inside a tube",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A thin wire along the \(z\)-axis carries \(I_0=4.00\,\text{A}\) along \(+z\) (out of the page). Around it, a long coaxial conducting tube with inner radius \(a=2.00\,\text{cm}\) and outer radius \(b=4.00\,\text{cm}\) carries \(I=6.00\,\text{A}\) along \(-z\). In the tube the current density grows with radius, \(J=\alpha r\).</p>
<figure class="figure"><svg viewBox="0 0 240 220" role="img" aria-label="Cross-section: a wire at the centre with current out of the page, inside a thick tube with current into the page">
<path class="zl" fill-rule="evenodd" d="M30,110 a90,90 0 1,0 180,0 a90,90 0 1,0 -180,0 Z M75,110 a45,45 0 1,0 90,0 a45,45 0 1,0 -90,0 Z"/>
<circle class="s" cx="120" cy="110" r="6"/><circle class="af" cx="120" cy="110" r="2"/>
<text x="115" y="48">&#215;</text><text x="182" y="114">&#215;</text><text x="115" y="182">&#215;</text><text x="48" y="114">&#215;</text><text x="163" y="68">&#215;</text><text x="68" y="160">&#215;</text>
<line class="m" x1="120" y1="110" x2="165" y2="110"/><text x="140" y="104">a</text><line class="m" x1="120" y1="110" x2="120" y2="20"/><text x="124" y="32">b</text></svg><figcaption>Cross-section: the wire's current comes out of the page, the tube's goes in.</figcaption></figure>
<ol class="parts"><li>(2 points) Find \(B\) at \(r=1.00\,\text{cm}\) and its sense (seen from \(+z\)).</li><li>(3 points) Find the net current enclosed by a circle of radius \(r\) inside the tube, and evaluate \(B\) at \(r=3.00\,\text{cm}\).</li><li>(3 points) At what radius inside the tube is \(B=0\)?</li><li>(2 points) Find \(B\) at \(r=6.00\,\text{cm}\) and its sense.</li></ol>`,
steps:[String.raw`<p><b>(a) Inside the hollow.</b> An Ampere circle of radius \(r\lt a\) encloses only the wire: \(B=\dfrac{\mu_0I_0}{2\pi r}=\dfrac{(2.00\times10^{-7})(4.00)}{0.0100}=8.00\times10^{-5}\,\text{T}\). Current out of the page gives field lines counterclockwise seen from \(+z\).</p>`,
String.raw`<p><b>(b) Tube current inside radius \(r\).</b> Thin rings carry \(dI=\alpha r\cdot2\pi r\,dr\), so the tube current inside \(r\) grows as \(r^3-a^3\). Scaling to the full \(6.00\,\text{A}\) at \(r=b\): the tube contributes \(I\,\dfrac{r^3-a^3}{b^3-a^3}\) along \(-z\), and
\[I_{\text{enc}}=I_0-I\,\frac{r^3-a^3}{b^3-a^3}\]
At \(r=3.00\,\text{cm}\): \(\dfrac{27-8}{64-8}=\dfrac{19}{56}=0.339\), so \(I_{\text{enc}}=4.00-2.04=1.96\,\text{A}\) and \(B=\dfrac{(2.00\times10^{-7})(1.964)}{0.0300}=1.31\times10^{-5}\,\text{T}\), still counterclockwise.</p>`,
String.raw`<p><b>(c) Zero field where the enclosed current is zero.</b> \(\dfrac{r^3-a^3}{b^3-a^3}=\dfrac{I_0}{I}=\dfrac23\), so \(r^3=8.00+\tfrac23(56.0)=45.3\,\text{cm}^3\) and \(r=3.57\,\text{cm}\). This is well past the middle of the wall, because more of the tube's current flows near its outer edge.</p>`,
String.raw`<p><b>(d) Outside.</b> \(I_{\text{enc}}=4.00-6.00=-2.00\,\text{A}\): net \(2.00\,\text{A}\) into the page. \(B=\dfrac{(2.00\times10^{-7})(2.00)}{0.0600}=6.67\times10^{-6}\,\text{T}\), clockwise seen from \(+z\).</p>`],
ans:String.raw`(a) \(8.00\times10^{-5}\,\text{T}\), counterclockwise; (b) \(I_{\text{enc}}=I_0-I\,(r^3-a^3)/(b^3-a^3)\); \(1.31\times10^{-5}\,\text{T}\), counterclockwise; (c) \(3.57\,\text{cm}\); (d) \(6.67\times10^{-6}\,\text{T}\), clockwise`,
hint:String.raw`With \(J=\alpha r\), the current inside radius \(r\) involves \(\int r\cdot r\,dr\). Fix \(\alpha\) with the tube's total current rather than computing it.`}
]},

"90.7":{
idea:String.raw`<p>A third full mock final on chapters 29 to 37 and quantum computing, with setups not used in A or B. Ten questions, 100 points, 120 minutes. Save it for last, after you have marked and redone A and B.</p>`,
body:String.raw`<p>Mock final C: two conceptual questions, then a rod on V-shaped rails, a toroid, an AC coil measurement, a laser beam, diffraction, two-colour fringes, relativity and one qubit question. 100 points.</p>
<div class="w" data-w="timer" data-o='{"k":"fin-c","min":120,"title":"Timer for mock final C"}'></div>
<p>Start the timer, then press Continue to go to the questions. The timer keeps running while you work.</p>
<h3>The questions</h3>
<div class="tablewrap"><table class="t qtab"><tr><th>Q</th><th>Pts</th><th>Topic</th><th>Section</th></tr>
<tr><td>Q1</td><td>8</td><td>light into water, a black film, a narrower slit, a lens under water (conceptual)</td><td>33.2, 35.4, 36.2, 34.4</td></tr>
<tr><td>Q2</td><td>8</td><td>two bulbs and an inductor (conceptual)</td><td>30.2, 30.4</td></tr>
<tr><td>Q3</td><td>12</td><td>rod on V-shaped rails</td><td>29.3, 29.4</td></tr>
<tr><td>Q4</td><td>12</td><td>inductance of a toroid, then switching it on</td><td>30.2, 30.3, 30.4</td></tr>
<tr><td>Q5</td><td>12</td><td>measuring a coil with an AC voltmeter: phase, power, resonance</td><td>31.3, 31.4, 31.5</td></tr>
<tr><td>Q6</td><td>10</td><td>a laser beam: fields, intensity, force on a tilted mirror</td><td>32.3, 32.4</td></tr>
<tr><td>Q7</td><td>10</td><td>slit, pinhole, and resolving two LEDs</td><td>36.2, 36.7</td></tr>
<tr><td>Q8</td><td>8</td><td>double slit with two colours</td><td>35.2</td></tr>
<tr><td>Q9</td><td>12</td><td>probe fired from a fast ship: speed, length, energy, Doppler</td><td>37.4, 37.5, 37.6, 37.8</td></tr>
<tr><td>Q10</td><td>8</td><td>a qubit on the Bloch sphere: gates, phase, entanglement</td><td>38.1, 38.2, 38.3, 38.4</td></tr></table></div>
<h3>After the timer stops</h3>
<p>Mark each question with the step by step solutions. Give yourself the points for a part only if your method and your number both match; give half if the setup is right but the arithmetic slips. For every lost point, write one line saying why (setup, sign or direction, algebra, or not knowing the idea), then redo that question two days later without looking.</p>`,
ptitle:"Paper",
problems:[
{ref:"Mock final C · Q1",title:"Four quick optics questions",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>Answer each part with a short reason.</p>
<ol class="parts"><li>(2 points) Red laser light, of wavelength \(650\,\text{nm}\) in air, goes from air into water (\(n=1.33\)). What happens to its frequency, its speed and its wavelength? Does a swimmer under water see a different colour?</li><li>(2 points) A vertical soap film lit with white light shows coloured bands. Just before it breaks, its top looks black in reflected light. Why black?</li><li>(2 points) Light passes through a single slit, which is then narrowed to half its width. What happens to the width of the central maximum on the screen, and to the brightness at its centre?</li><li>(2 points) A thin glass lens (\(n=1.50\)) has focal length \(20.0\,\text{cm}\) in air. It is put under water. Is it still converging? Find its new focal length.</li></ol>`,
steps:[String.raw`<p><b>(a) The frequency is set by the source.</b> The wave crests can't pile up or vanish at the surface, so \(f\) stays the same. The speed drops to \(c/n=2.26\times10^8\,\text{m/s}\), and so does the wavelength: \(650/1.33=489\,\text{nm}\). The colour we see is tied to the frequency (and inside the eye the light is in the eye's own fluid anyway), so it still looks red.</p>`,
String.raw`<p><b>(b) A very thin film cancels every colour.</b> Where the film is much thinner than a wavelength, the extra path \(2t\) is almost zero. The reflection at the front (air to soap, low to high index) gets a half-cycle shift; the one at the back (soap to air) doesn't. So the two reflected waves are half a cycle apart for every wavelength and cancel: black.</p>`,
String.raw`<p><b>(c) Narrow slit, wide pattern.</b> The first zeros are at \(\sin\theta=\pm\lambda/a\). Halving \(a\) doubles the angle, so the central maximum is twice as wide. Half as much light gets through and it is spread over twice the width, so the centre is a quarter as bright (the central intensity goes as \(a^2\)).</p>`,
String.raw`<p><b>(d) Lensmaker's equation in a medium.</b> The power is proportional to \(\left(\dfrac{n_{\text{lens}}}{n_{\text{medium}}}-1\right)\): \(0.500\) in air, and \(\dfrac{1.50}{1.33}-1=0.1278\) in water. So
\[f_{\text{water}}=20.0\,\text{cm}\times\frac{0.500}{0.1278}=78.2\,\text{cm}\]
Still converging, since the glass is still denser than its surroundings, but much weaker. In a liquid with \(n\gt1.50\) it would diverge.</p>`],
ans:String.raw`(a) \(f\) unchanged; \(v=2.26\times10^8\,\text{m/s}\); \(\lambda=489\,\text{nm}\); still red; (b) thickness near zero plus one half-cycle reflection shift gives destructive interference for every colour; (c) twice as wide, a quarter as bright at the centre; (d) still converging, \(f=78.2\,\text{cm}\)`,
hint:String.raw`For (d), the lens bends light because of the index difference between the glass and what surrounds it.`},

{ref:"Mock final C · Q2",title:"Two bulbs and an inductor",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>Two identical bulbs A and B (each of resistance \(R\), treated as constant) are in two parallel branches across an ideal battery of emf \(\mathcal E\), with switch S in the battery line. Bulb A is in series with an ideal inductor \(L\) (no resistance); bulb B is alone in its branch.</p>
<figure class="figure"><svg viewBox="0 0 340 200" role="img" aria-label="Battery and switch feeding two parallel branches: bulb A with an inductor, and bulb B alone">
<line class="s" x1="40" y1="30" x2="280" y2="30"/><line class="s" x1="40" y1="170" x2="280" y2="170"/>
<line class="s" x1="40" y1="30" x2="40" y2="48"/><circle class="s" cx="40" cy="52" r="3"/><circle class="s" cx="40" cy="74" r="3"/><line class="s" x1="40" y1="55" x2="52" y2="70"/><text x="50" y="58">S</text>
<line class="s" x1="40" y1="77" x2="40" y2="100"/><line class="s" x1="25" y1="100" x2="55" y2="100"/><line class="s" x1="32" y1="110" x2="48" y2="110"/><line class="s" x1="40" y1="110" x2="40" y2="170"/><text x="58" y="98">+</text><text x="60" y="122">&#8496;</text>
<line class="s" x1="170" y1="30" x2="170" y2="53"/><circle class="s" cx="170" cy="65" r="12"/><line class="s" x1="161.5" y1="56.5" x2="178.5" y2="73.5"/><line class="s" x1="161.5" y1="73.5" x2="178.5" y2="56.5"/><text x="140" y="70">A</text>
<path class="s" d="M170,77 v13 a6,6 0 0,1 0,12 a6,6 0 0,1 0,12 a6,6 0 0,1 0,12 a6,6 0 0,1 0,12 v32"/><text x="186" y="124">L</text>
<line class="s" x1="280" y1="30" x2="280" y2="88"/><circle class="s" cx="280" cy="100" r="12"/><line class="s" x1="271.5" y1="91.5" x2="288.5" y2="108.5"/><line class="s" x1="271.5" y1="108.5" x2="288.5" y2="91.5"/><line class="s" x1="280" y1="112" x2="280" y2="170"/><text x="298" y="104">B</text></svg><figcaption>Switch S is drawn open. Bulb A shares its branch with the inductor; bulb B has its own branch.</figcaption></figure>
<ol class="parts"><li>(2 points) S is closed. Describe each bulb just after closing, and how it changes.</li><li>(2 points) Long after closing, compare the two bulbs.</li><li>(2 points) S is then opened. What happens to each bulb? Does either flash brighter?</li><li>(2 points) Just after S opens, how big is the emf across the inductor, compared with \(\mathcal E\)?</li></ol>`,
steps:[String.raw`<p><b>(a) Each branch sees the full \(\mathcal E\).</b> The battery is ideal, so the branches don't affect each other while S is closed. B has no inductor: its current jumps to \(\mathcal E/R\) and it lights fully at once. In A's branch the inductor opposes the change: the current starts at zero and grows as \(\dfrac{\mathcal E}{R}(1-e^{-t/\tau})\) with \(\tau=L/R\). A starts dark and brightens.</p>`,
String.raw`<p><b>(b) Steady state.</b> An ideal inductor in steady DC is a plain wire. Both branches carry \(\mathcal E/R\): the bulbs are equally bright.</p>`,
String.raw`<p><b>(c) Opening S leaves one series loop.</b> Without the battery, A, L and B form a single loop. The inductor keeps its current \(\mathcal E/R\) going for an instant: through A in the same direction as before, and through B in the reverse direction. Both glow as brightly as before for a moment, then fade together with \(\tau'=L/(2R)\). Neither flashes brighter, because the inductor's current is no larger than B's was. B's current reverses, but brightness doesn't care about direction.</p>`,
String.raw`<p><b>(d) The inductor drives the loop.</b> It pushes \(\mathcal E/R\) through a total resistance \(2R\), so its emf is \(\dfrac{\mathcal E}{R}(2R)=2\mathcal E\), twice the battery's emf. An inductor can produce a larger voltage than the source that charged it.</p>`],
ans:String.raw`(a) B lights fully at once; A starts dark and brightens with \(\tau=L/R\); (b) equally bright; (c) both keep their brightness for an instant (current in B reversed), then fade together with \(\tau'=L/2R\); neither flashes; (d) \(2\mathcal E\)`,
hint:String.raw`An inductor's current can't jump. After S opens, follow the inductor's current around the only loop left.`},

{ref:"Mock final C · Q3",title:"A rod on V-shaped rails",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>Two straight conducting rails meet at O: one runs along the \(x\)-axis, the other along the line at \(\alpha=30.0^\circ\) above it. A straight rod, always perpendicular to the \(x\)-axis, slides along them at constant speed \(v=2.00\,\text{m/s}\), starting at O at \(t=0\), so that the rod and rails form a growing triangle. A uniform field \(B=0.350\,\text{T}\) points into the page. The rails and the rod are made of the same wire, with resistance \(0.150\,\Omega\) per metre; contact resistance is negligible.</p>
<figure class="figure"><svg viewBox="0 0 340 200" role="img" aria-label="Two rails meeting at O at 30 degrees, a vertical rod sliding to the right, field into the page">
<line class="s" x1="40" y1="170" x2="320" y2="170"/><line class="s" x1="40" y1="170" x2="320" y2="8"/>
<line class="a" x1="220" y1="176" x2="220" y2="58" stroke-width="4"/><line class="s" x1="228" y1="120" x2="270" y2="120"/><path class="af" d="M278,120 l-8,-4 v8 z"/><text x="258" y="112">v</text>
<text x="100" y="162">&#215;</text><text x="150" y="162">&#215;</text><text x="150" y="132">&#215;</text><text x="190" y="158">&#215;</text><text x="190" y="110">&#215;</text><text x="270" y="158">&#215;</text><text x="300" y="100">&#215;</text><text x="90" y="60">&#215;</text>
<text x="76" y="164">30&#176;</text><text x="28" y="186">O</text><text x="312" y="188">x</text><text x="228" y="80">rod</text></svg><figcaption>The circuit is the triangle formed by the two rails and the rod.</figcaption></figure>
<ol class="parts"><li>(3 points) Find the magnetic flux through the triangle as a function of \(t\), and the emf at \(t=3.00\,\text{s}\).</li><li>(3 points) Find the current at \(t=3.00\,\text{s}\), and show that it is the same at every time. Which way does it circulate?</li><li>(3 points) What force must be applied to the rod at \(t=3.00\,\text{s}\) to keep its speed constant? Check that its power equals the power dissipated.</li><li>(3 points) Find the charge that passes through the rod, and the thermal energy produced, during the first \(3.00\,\text{s}\).</li></ol>`,
steps:[String.raw`<p><b>(a) Geometry at time \(t\).</b> The rod is at \(x=vt\). Its length inside the circuit is \(\ell=x\tan\alpha\), and the triangle's area is \(A=\tfrac12x^2\tan\alpha\). So
\[\Phi_B=\tfrac12Bv^2t^2\tan\alpha,\qquad\mathcal E=\frac{d\Phi_B}{dt}=Bv^2t\tan\alpha=Bv\ell\]
At \(t=3.00\,\text{s}\): \(x=6.00\,\text{m}\), \(\ell=3.46\,\text{m}\), \(\mathcal E=(0.350)(2.00)(3.464)=2.42\,\text{V}\).</p>`,
String.raw`<p><b>(b) The resistance grows too.</b> The perimeter is \(x+x\tan\alpha+\dfrac{x}{\cos\alpha}=x(1+0.5774+1.1547)=2.732x=16.39\,\text{m}\), so \(R=(0.150)(16.39)=2.46\,\Omega\) and \(I=\dfrac{2.425}{2.459}=0.986\,\text{A}\). In general
\[I=\frac{Bvx\tan\alpha}{(0.150\,\Omega/\text{m})\,x\,(1+\tan\alpha+\sec\alpha)}\]
and \(x\) cancels: the emf and the resistance both grow in proportion to \(t\), so the current is constant.</p>`,
String.raw`<p><b>(b) Direction by Lenz.</b> The flux into the page is growing, so the induced current makes field out of the page inside the triangle: counterclockwise, which is up the rod. Check with the force on positive charges in the rod: \(\hat{\imath}\times(-\hat k)=+\hat{\jmath}\).</p>`,
String.raw`<p><b>(c) Force and power.</b> The magnetic force on the rod is \(I\ell B=(0.986)(3.464)(0.350)=1.20\,\text{N}\), opposing the motion, so you must push with \(1.20\,\text{N}\) along \(+x\). Power: \(Fv=2.39\,\text{W}\), and \(I^2R=(0.986)^2(2.459)=2.39\,\text{W}\). They agree. The force grows in proportion to \(t\), because \(\ell\) does.</p>`,
String.raw`<p><b>(d) Charge and heat.</b> The current is constant, so \(q=It=(0.986)(3.00)=2.96\,\text{C}\). The power grows linearly from zero to \(2.39\,\text{W}\), so the heat is the area of a triangle: \(\tfrac12(2.391\,\text{W})(3.00\,\text{s})=3.59\,\text{J}\), equal to the work you did.</p>`],
ans:String.raw`(a) \(\Phi_B=\tfrac12Bv^2t^2\tan\alpha\); \(\mathcal E=2.42\,\text{V}\); (b) \(0.986\,\text{A}\) at every time, counterclockwise (up the rod); (c) \(1.20\,\text{N}\) along \(+x\); \(2.39\,\text{W}\) both ways; (d) \(2.96\,\text{C}\), \(3.59\,\text{J}\)`,
hint:String.raw`Write both the emf and the circuit's resistance in terms of \(x=vt\) before plugging in numbers.`},

{ref:"Mock final C · Q4",title:"Switching on a toroid",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A toroid of \(N=500\) turns is wound on a nonmagnetic core with a rectangular cross-section: inner radius \(a=4.00\,\text{cm}\), outer radius \(b=6.00\,\text{cm}\), height \(h=1.50\,\text{cm}\). It is connected in series with a resistor \(R=8.00\,\Omega\) (which includes the winding's resistance), an ideal \(12.0\,\text{V}\) battery and a switch, closed at \(t=0\).</p>
<ol class="parts"><li>(4 points) Use Ampere's law and the flux through one turn to find the inductance \(L\).</li><li>(3 points) Find the time constant and the final current. At what time are the voltages across the toroid and across the resistor equal?</li><li>(3 points) At that moment, find the current, the energy stored in the toroid, and the rate at which energy is being stored.</li><li>(2 points) In steady state, find the largest and smallest \(B\) in the core, and where each occurs.</li></ol>`,
steps:[String.raw`<p><b>(a) Field in the core.</b> An Ampere circle of radius \(r\) inside the core links all \(N\) turns: \(B(2\pi r)=\mu_0NI\), so \(B=\dfrac{\mu_0NI}{2\pi r}\), weaker toward the outside.</p>`,
String.raw`<p><b>(a) Flux and inductance.</b> One turn encloses the rectangle from \(a\) to \(b\), height \(h\):
\[\Phi_B=\int_a^b\frac{\mu_0NI}{2\pi r}h\,dr=\frac{\mu_0NIh}{2\pi}\ln\frac ba\]
\[L=\frac{N\Phi_B}{I}=\frac{\mu_0N^2h}{2\pi}\ln\frac ba=(2.00\times10^{-7})(500)^2(0.0150)(0.4055)=3.04\times10^{-4}\,\text{H}\]</p>`,
String.raw`<p><b>(b) R-L growth.</b> \(\tau=\dfrac LR=\dfrac{3.041\times10^{-4}}{8.00}=3.80\times10^{-5}\,\text{s}=38.0\,\mu\text{s}\) and \(I_f=\dfrac{12.0}{8.00}=1.50\,\text{A}\). The toroid's voltage is \(\mathcal Ee^{-t/\tau}\) and the resistor's is \(\mathcal E(1-e^{-t/\tau})\). They are equal when \(e^{-t/\tau}=\tfrac12\), at \(t=\tau\ln2=26.3\,\mu\text{s}\).</p>`,
String.raw`<p><b>(c) At that moment.</b> \(I=\tfrac12I_f=0.750\,\text{A}\). Stored energy \(U=\tfrac12LI^2=\tfrac12(3.041\times10^{-4})(0.750)^2=8.55\times10^{-5}\,\text{J}\). Each element has \(6.00\,\text{V}\), so energy goes into the field at \(Iv_L=(0.750)(6.00)=4.50\,\text{W}\), the same rate at which the resistor turns it into heat.</p>`,
String.raw`<p><b>(d) Field range.</b> With \(I=1.50\,\text{A}\), the largest field is at the inner edge: \(B(a)=\dfrac{(2.00\times10^{-7})(500)(1.50)}{0.0400}=3.75\times10^{-3}\,\text{T}\). The smallest is at the outer edge: \(B(b)=2.50\times10^{-3}\,\text{T}\). Outside the core, \(B=0\).</p>`],
ans:String.raw`(a) \(L=\mu_0N^2h\ln(b/a)/2\pi=3.04\times10^{-4}\,\text{H}\); (b) \(\tau=38.0\,\mu\text{s}\), \(I_f=1.50\,\text{A}\), equal at \(t=\tau\ln2=26.3\,\mu\text{s}\); (c) \(0.750\,\text{A}\), \(8.55\times10^{-5}\,\text{J}\), \(4.50\,\text{W}\); (d) \(3.75\,\text{mT}\) at \(r=a\), \(2.50\,\text{mT}\) at \(r=b\)`,
hint:String.raw`The field in a toroid depends on \(r\), so the flux through one turn is an integral across the rectangle.`},

{ref:"Mock final C · Q5",title:"Measuring a coil with a voltmeter",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A coil with unknown resistance \(r\) and inductance \(L\) is connected in series with a resistor \(R=100\,\Omega\) across a \(120\,\text{V}\) rms, \(50.0\,\text{Hz}\) supply. An AC voltmeter reads \(40.0\,\text{V}\) rms across \(R\) and \(90.0\,\text{V}\) rms across the coil.</p>
<figure class="figure"><svg viewBox="0 0 340 170" role="img" aria-label="An AC source in series with a resistor R and a coil that has both resistance and inductance">
<circle class="s" cx="40" cy="95" r="20"/><text x="32" y="100">~</text><line class="s" x1="40" y1="75" x2="40" y2="30"/><line class="s" x1="40" y1="115" x2="40" y2="150"/>
<line class="s" x1="40" y1="30" x2="100" y2="30"/><polyline class="s" points="100,30 110,30 115,22 125,38 135,22 145,38 155,22 160,30 170,30"/><text x="126" y="58">R</text>
<line class="s" x1="170" y1="30" x2="210" y2="30"/><rect class="s" x="210" y="16" width="90" height="28"/><text x="220" y="35">coil (r, L)</text>
<polyline class="s" points="300,30 320,30 320,150 40,150"/><text x="72" y="100">120 V, 50.0 Hz</text></svg><figcaption>The voltmeter is used across \(R\), then across the coil.</figcaption></figure>
<ol class="parts"><li>(2 points) Find the rms current. Why don't the two readings add up to \(120\,\text{V}\)?</li><li>(4 points) Find \(r\) and \(L\).</li><li>(3 points) Find the phase angle between the supply voltage and the current, the power factor, the average power delivered by the supply, and the power used in the coil.</li><li>(3 points) A capacitor is added in series so that the current comes into phase with the supply. Find \(C\), the new rms current, and the new voltmeter reading across the coil.</li></ol>`,
steps:[String.raw`<p><b>(a) Current from the resistor.</b> \(I=\dfrac{40.0}{100}=0.400\,\text{A}\). The coil's voltage leads the current but the resistor's is in phase with it, so the two are not in step: they add as phasors, not as numbers.</p>`,
String.raw`<p><b>(b) Two phasor triangles.</b> The coil has \(Ir\) in phase with \(I\) and \(IX_L\) at \(90^\circ\):
\[(Ir)^2+(IX_L)^2=90.0^2,\qquad(40.0+Ir)^2+(IX_L)^2=120^2\]
Subtracting: \(1600+80.0\,Ir=14400-8100\), so \(Ir=58.75\,\text{V}\) and \(r=147\,\Omega\).</p>`,
String.raw`<p><b>(b) Inductance.</b> \(IX_L=\sqrt{8100-3452}=68.2\,\text{V}\), so \(X_L=170\,\Omega\) and \(L=\dfrac{X_L}{2\pi f}=\dfrac{170.45}{314.16}=0.543\,\text{H}\).</p>`,
String.raw`<p><b>(c) Phase and power.</b> \(Z=120/0.400=300\,\Omega\). \(\tan\phi=\dfrac{X_L}{R+r}=\dfrac{170.4}{246.9}\), so \(\phi=34.6^\circ\), with the voltage leading. Power factor \(\cos\phi=\dfrac{246.9}{300}=0.823\). \(P=VI\cos\phi=(120)(0.400)(0.823)=39.5\,\text{W}\); check: \(I^2(R+r)=(0.400)^2(246.9)=39.5\,\text{W}\). The coil uses \(I^2r=23.5\,\text{W}\), all in its resistance; the ideal inductance takes no average power.</p>`,
String.raw`<p><b>(d) Cancel the reactance.</b> In phase means \(X_C=X_L\): \(C=\dfrac{1}{\omega X_L}=\dfrac1{(314.2)(170.4)}=1.87\times10^{-5}\,\text{F}=18.7\,\mu\text{F}\). Now \(Z=R+r=246.9\,\Omega\), so \(I=\dfrac{120}{246.9}=0.486\,\text{A}\). The coil's own impedance is \(\sqrt{r^2+X_L^2}=225\,\Omega\) (that is \(90.0/0.400\)), so the voltmeter now reads \((0.486)(225)=109\,\text{V}\) across it.</p>`],
ans:String.raw`(a) \(0.400\,\text{A}\); the voltages are out of phase and add as phasors; (b) \(r=147\,\Omega\), \(X_L=170\,\Omega\), \(L=0.543\,\text{H}\); (c) \(\phi=34.6^\circ\) (voltage leads), power factor \(0.823\), \(39.5\,\text{W}\), \(23.5\,\text{W}\) in the coil; (d) \(18.7\,\mu\text{F}\), \(0.486\,\text{A}\), \(109\,\text{V}\)`,
hint:String.raw`Draw the phasors: the resistor's voltage and the coil's \(Ir\) point the same way, the coil's \(IX_L\) is at right angles to them.`},

{ref:"Mock final C · Q6",title:"A laser beam",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A laser beam in vacuum has electric field \(\vec E=E_{\max}\cos(ky+\omega t)\,\hat{\imath}\), with \(E_{\max}=2.00\times10^4\,\text{V/m}\) and \(k=1.20\times10^7\,\text{rad/m}\). The beam's cross-section is \(2.00\,\text{mm}^2\), with uniform intensity across it.</p>
<ol class="parts"><li>(3 points) Which way does the beam travel? Find its wavelength and frequency.</li><li>(2 points) Write \(\vec B(y,t)\): its amplitude and direction.</li><li>(2 points) Find the intensity and the power of the beam.</li><li>(3 points) The whole beam hits a perfectly reflecting mirror at \(45.0^\circ\) from the normal. Find the force on the mirror. Compare it with the force if the beam were absorbed at normal incidence.</li></ol>`,
steps:[String.raw`<p><b>(a) Direction and wavelength.</b> The phase \(ky+\omega t\) stays constant if \(y\) decreases as \(t\) grows, so the wave travels along \(-y\). \(\lambda=\dfrac{2\pi}{k}=\dfrac{2\pi}{1.20\times10^7}=5.24\times10^{-7}\,\text{m}=524\,\text{nm}\) (green), and \(f=\dfrac c\lambda=5.73\times10^{14}\,\text{Hz}\) (\(\omega=ck=3.60\times10^{15}\,\text{rad/s}\)).</p>`,
String.raw`<p><b>(b) The magnetic field.</b> \(B_{\max}=\dfrac{E_{\max}}c=\dfrac{2.00\times10^4}{3.00\times10^8}=6.67\times10^{-5}\,\text{T}\). \(\vec E\times\vec B\) must point along \(-\hat{\jmath}\), and \(\hat{\imath}\times\hat k=-\hat{\jmath}\), so
\[\vec B=B_{\max}\cos(ky+\omega t)\,\hat k\]
in phase with \(\vec E\).</p>`,
String.raw`<p><b>(c) Intensity and power.</b>
\[I=\frac{E_{\max}^2}{2\mu_0c}=\frac{(2.00\times10^4)^2}{2(4\pi\times10^{-7})(3.00\times10^8)}=5.31\times10^5\,\text{W/m}^2\]
\(P=IA=(5.305\times10^5)(2.00\times10^{-6})=1.06\,\text{W}\).</p>`,
String.raw`<p><b>(d) Momentum bookkeeping.</b> The beam brings momentum at the rate \(P/c\). Reflection reverses the component normal to the mirror and keeps the parallel one, so the normal momentum changes at the rate \(2(P/c)\cos45.0^\circ\):
\[F=\frac{2(1.061)(0.7071)}{3.00\times10^8}=5.00\times10^{-9}\,\text{N}\]
perpendicular to the mirror, pushing into it. Absorbed at normal incidence: \(F=P/c=3.54\times10^{-9}\,\text{N}\), along the beam. The whole beam is caught either way, so the force goes as \(\cos\theta\); the pressure formula has \(\cos^2\theta\) only because the beam's spot on the mirror grows by \(1/\cos\theta\).</p>`],
ans:String.raw`(a) along \(-y\); \(524\,\text{nm}\); \(5.73\times10^{14}\,\text{Hz}\); (b) \(\vec B=(6.67\times10^{-5}\,\text{T})\cos(ky+\omega t)\,\hat k\); (c) \(5.31\times10^5\,\text{W/m}^2\), \(1.06\,\text{W}\); (d) \(5.00\times10^{-9}\,\text{N}\) normal to the mirror; absorbed at normal incidence, \(3.54\times10^{-9}\,\text{N}\)`,
hint:String.raw`The Poynting vector \(\vec E\times\vec B\) points along the direction of travel. For (d), work with the beam's momentum per second, not the pressure.`},

{ref:"Mock final C · Q7",title:"Slit, pinhole and two LEDs",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A helium-neon laser (\(\lambda=633\,\text{nm}\)) shines on a screen \(2.50\,\text{m}\) away.</p>
<ol class="parts"><li>(2 points) The beam passes through a single slit \(0.120\,\text{mm}\) wide. Find the width of the central bright maximum on the screen.</li><li>(3 points) Find the intensity at \(5.00\,\text{mm}\) from the centre of the pattern, as a fraction of the central intensity.</li><li>(2 points) The slit is replaced by a circular pinhole of diameter \(0.120\,\text{mm}\). Find the radius of the first dark ring on the screen.</li><li>(3 points) Two small LEDs \(2.00\,\text{mm}\) apart both emit at \(550\,\text{nm}\). Your pupil is \(3.00\,\text{mm}\) across. Using Rayleigh's criterion, how far away can you be and still see them as two?</li></ol>`,
steps:[String.raw`<p><b>(a) First zeros.</b> They are at \(y=\pm\lambda L/a\), so the central maximum is
\[\frac{2\lambda L}{a}=\frac{2(633\times10^{-9})(2.50)}{0.120\times10^{-3}}=2.64\times10^{-2}\,\text{m}=26.4\,\text{mm}\]
wide.</p>`,
String.raw`<p><b>(b) Single-slit intensity.</b> With small angles, \(\dfrac\beta2=\dfrac{\pi ay}{\lambda L}=\dfrac{\pi(0.120\times10^{-3})(5.00\times10^{-3})}{(633\times10^{-9})(2.50)}=1.191\,\text{rad}\). Then
\[\frac I{I_0}=\left[\frac{\sin(\beta/2)}{\beta/2}\right]^2=\left(\frac{0.9289}{1.191}\right)^2=0.608\]
This point is inside the central maximum (which reaches \(13.2\,\text{mm}\)), so a large fraction makes sense.</p>`,
String.raw`<p><b>(c) Circular aperture.</b> The first dark ring is at \(\sin\theta_1=1.22\dfrac\lambda D=\dfrac{1.22(633\times10^{-9})}{0.120\times10^{-3}}=6.44\times10^{-3}\), so its radius is \(L\tan\theta_1\approx(2.50)(6.44\times10^{-3})=16.1\,\text{mm}\), 22% farther out than the slit's first zero.</p>`,
String.raw`<p><b>(d) Rayleigh's criterion.</b> The smallest resolvable angle is \(\theta_R=1.22\dfrac\lambda D=\dfrac{1.22(550\times10^{-9})}{3.00\times10^{-3}}=2.24\times10^{-4}\,\text{rad}\). The LEDs subtend \(s/L\), so the largest distance is
\[L_{\max}=\frac{s}{\theta_R}=\frac{2.00\times10^{-3}}{2.237\times10^{-4}}=8.94\,\text{m}\]</p>`],
ans:String.raw`(a) \(26.4\,\text{mm}\); (b) \(0.608\); (c) \(16.1\,\text{mm}\); (d) \(8.94\,\text{m}\)`,
hint:String.raw`Keep \(\beta/2\) in radians. A circular hole has the extra factor 1.22.`},

{ref:"Mock final C · Q8",title:"Two colours through one double slit",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>Light containing two wavelengths, \(\lambda_1=480\,\text{nm}\) and \(\lambda_2=600\,\text{nm}\), falls on a double slit with \(d=0.150\,\text{mm}\). The screen is \(1.50\,\text{m}\) away. Use small angles.</p>
<ol class="parts"><li>(2 points) Find the bright-fringe spacing for each colour.</li><li>(3 points) Apart from the centre, where is the nearest point on the screen at which bright fringes of both colours coincide? Which orders are they?</li><li>(2 points) Is there any point on the screen where both colours have a dark fringe?</li><li>(1 point) The whole apparatus is put under water (\(n=1.33\)). Find the new fringe spacing for the \(600\,\text{nm}\) light.</li></ol>`,
steps:[String.raw`<p><b>(a) Spacing.</b> \(\Delta y=\dfrac{\lambda L}{d}\): for \(480\,\text{nm}\), \(\dfrac{(480\times10^{-9})(1.50)}{0.150\times10^{-3}}=4.80\,\text{mm}\); for \(600\,\text{nm}\), \(6.00\,\text{mm}\).</p>`,
String.raw`<p><b>(b) Same path difference for both.</b> Bright fringes coincide where \(m_1\lambda_1=m_2\lambda_2\): \(480m_1=600m_2\), or \(4m_1=5m_2\). The smallest nonzero solution is \(m_1=5\), \(m_2=4\), with path difference \(2400\,\text{nm}\). On the screen, \(y=5(4.80)=4(6.00)=24.0\,\text{mm}\) from the centre (on both sides).</p>`,
String.raw`<p><b>(c) Both dark needs odd multiples of half-wavelengths.</b> We would need \((m_1+\tfrac12)480=(m_2+\tfrac12)600\), that is \(4(2m_1+1)=5(2m_2+1)\). The left side is even and the right side is odd, so there is no solution: nowhere on the screen are both colours dark at once.</p>`,
String.raw`<p><b>(d) Shorter wavelength in water.</b> \(\lambda=600/1.33=451\,\text{nm}\), so \(\Delta y=\dfrac{6.00\,\text{mm}}{1.33}=4.51\,\text{mm}\).</p>`],
ans:String.raw`(a) \(4.80\,\text{mm}\) and \(6.00\,\text{mm}\); (b) \(24.0\,\text{mm}\) from the centre, 5th order of \(480\,\text{nm}\) and 4th order of \(600\,\text{nm}\); (c) no: \(4(2m_1+1)=5(2m_2+1)\) has no integer solution; (d) \(4.51\,\text{mm}\)`,
hint:String.raw`Compare path differences, not screen positions. For (c), look at whether each side of your equation is even or odd.`},

{ref:"Mock final C · Q9",title:"A probe fired from a fast ship",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A spaceship moves away from Earth at \(0.800c\). It fires a probe straight ahead (also away from Earth) at \(0.600c\) relative to the ship. The probe's proper length is \(12.0\,\text{m}\) and its mass is \(200\,\text{kg}\).</p>
<ol class="parts"><li>(3 points) Find the probe's velocity relative to Earth.</li><li>(3 points) Find the probe's length as measured in Earth's frame.</li><li>(3 points) Find the probe's kinetic energy in Earth's frame and in the ship's frame. Why are they different?</li><li>(3 points) The probe transmits radio waves at \(3.00\,\text{GHz}\) in its own frame, back toward the ship and Earth. What frequency does the ship receive? What does Earth receive?</li></ol>`,
steps:[String.raw`<p><b>(a) Relativistic velocity addition.</b>
\[v=\frac{u+v'}{1+uv'/c^2}=\frac{0.800+0.600}{1+0.480}\,c=0.946c=2.84\times10^8\,\text{m/s}\]
away from Earth. Not \(1.40c\): nothing overtakes light.</p>`,
String.raw`<p><b>(b) Length contraction.</b> \(v/c=1.40/1.48=35/37\), so \(\gamma=\dfrac{1}{\sqrt{1-(35/37)^2}}=\dfrac{37}{12}=3.08\). The length along the motion is \(L=\dfrac{12.0\,\text{m}}{3.083}=3.89\,\text{m}\).</p>`,
String.raw`<p><b>(c) Kinetic energy depends on the frame.</b> Rest energy \(mc^2=(200)(3.00\times10^8)^2=1.80\times10^{19}\,\text{J}\). Earth frame: \(K=(\gamma-1)mc^2=(2.083)(1.80\times10^{19})=3.75\times10^{19}\,\text{J}\). Ship frame: \(\gamma'=\dfrac1{\sqrt{1-0.600^2}}=1.25\), so \(K'=(0.25)(1.80\times10^{19})=4.50\times10^{18}\,\text{J}\). Speed is relative, so kinetic energy is too, just as in classical mechanics. Only the rest energy is the same in every frame.</p>`,
String.raw`<p><b>(d) Doppler for a receding source.</b> \(f=f_0\sqrt{\dfrac{1-\beta}{1+\beta}}\). The probe moves away from the ship at \(0.600c\): \(f=3.00\sqrt{\dfrac{0.400}{1.600}}=1.50\,\text{GHz}\). It moves away from Earth at \(\tfrac{35}{37}c\): \(f=3.00\sqrt{\dfrac{2/37}{72/37}}=\dfrac{3.00}{6}=0.500\,\text{GHz}\). Check: the factors multiply. The ship's own recession at \(0.800c\) has factor \(\sqrt{0.2/1.8}=\tfrac13\), and \(\tfrac12\times\tfrac13=\tfrac16\).</p>`],
ans:String.raw`(a) \(0.946c=2.84\times10^8\,\text{m/s}\), away from Earth; (b) \(3.89\,\text{m}\); (c) \(3.75\times10^{19}\,\text{J}\) (Earth), \(4.50\times10^{18}\,\text{J}\) (ship): kinetic energy depends on the frame; (d) ship \(1.50\,\text{GHz}\), Earth \(0.500\,\text{GHz}\)`,
hint:String.raw`Get the probe's speed relative to Earth first; (b), (c) and the Earth part of (d) all use it.`},

{ref:"Mock final C · Q10",title:"A qubit on the Bloch sphere",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A qubit is prepared at the point on the Bloch sphere with \(\theta=60.0^\circ\) and \(\phi=90.0^\circ\). Use \(|\psi\rangle=\cos\tfrac\theta2|0\rangle+e^{i\phi}\sin\tfrac\theta2|1\rangle\), the Hadamard gate \(H=\tfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\) and the phase gate \(S^\dagger=\begin{pmatrix}1&0\\0&-i\end{pmatrix}\).</p>
<ol class="parts"><li>(2 points) Write \(|\psi\rangle\) with numbers. Give \(P(0)\), \(P(1)\) and the Bloch vector.</li><li>(2 points) Apply \(H\), then measure. Find the probabilities.</li><li>(2 points) Instead apply \(S^\dagger\), then \(H\), then measure. Find the probabilities. Why do they differ from (b)?</li><li>(2 points) Instead, \(|\psi\rangle\) is used as the control of a CNOT whose target starts in \(|0\rangle\) (write states as \(|q_0q_1\rangle\), with \(q_0\) the control). Write the two-qubit state, give the probabilities of the four outcomes, and say whether it is entangled.</li></ol>`,
steps:[String.raw`<p><b>(a) Plug in the angles.</b> \(\cos30^\circ=\tfrac{\sqrt3}2\), \(\sin30^\circ=\tfrac12\), \(e^{i90^\circ}=i\):
\[|\psi\rangle=\frac{\sqrt3}2|0\rangle+\frac i2|1\rangle\]
\(P(0)=\tfrac34=0.750\), \(P(1)=0.250\). Bloch vector \((\sin\theta\cos\phi,\ \sin\theta\sin\phi,\ \cos\theta)=(0,\ 0.866,\ 0.500)\).</p>`,
String.raw`<p><b>(b) Hadamard.</b>
\[H|\psi\rangle=\frac{1}{\sqrt2}\left[\left(\tfrac{\sqrt3}2+\tfrac i2\right)|0\rangle+\left(\tfrac{\sqrt3}2-\tfrac i2\right)|1\rangle\right]\]
Each bracket has \(|\cdot|^2=\tfrac34+\tfrac14=1\), so \(P(0)=P(1)=\tfrac12\). On the sphere, \(H\) swaps the \(x\) and \(z\) axes and flips \(y\); the new \(z\) is the old \(x=0\), a point on the equator.</p>`,
String.raw`<p><b>(c) Undo the phase first.</b> \(S^\dagger\) multiplies the \(|1\rangle\) amplitude by \(-i\): \(\tfrac i2(-i)=\tfrac12\), so \(S^\dagger|\psi\rangle=\tfrac{\sqrt3}2|0\rangle+\tfrac12|1\rangle\), now on the \(x\)-\(z\) great circle with \(x=0.866\). Then \(H\) gives amplitudes \(\dfrac{\sqrt3/2+1/2}{\sqrt2}=0.966\) and \(\dfrac{\sqrt3/2-1/2}{\sqrt2}=0.259\): \(P(0)=\dfrac{2+\sqrt3}4=0.933\), \(P(1)=0.0670\). The relative phase \(i\) doesn't show in a direct measurement, but it changes how the two amplitudes interfere after \(H\).</p>`,
String.raw`<p><b>(d) CNOT copies the basis label, not the state.</b> It flips \(q_1\) only in the \(|1\rangle\) part of \(q_0\):
\[\text{CNOT}\,|\psi\rangle|0\rangle=\frac{\sqrt3}2|00\rangle+\frac i2|11\rangle\]
\(P(00)=0.750\), \(P(11)=0.250\), \(P(01)=P(10)=0\). Product test with amplitudes \(a,b,c,d\) for \(|00\rangle,|01\rangle,|10\rangle,|11\rangle\): \(ad-bc=\tfrac{\sqrt3}2\cdot\tfrac i2-0=\tfrac{\sqrt3}4i\neq0\), so it is entangled: measuring either qubit fixes the other.</p>`],
ans:String.raw`(a) \(|\psi\rangle=\tfrac{\sqrt3}2|0\rangle+\tfrac i2|1\rangle\); \(0.750\), \(0.250\); Bloch vector \((0,\,0.866,\,0.500)\); (b) \(\tfrac12\) each; (c) \(0.933\) and \(0.0670\): removing the phase changes the interference; (d) \(\tfrac{\sqrt3}2|00\rangle+\tfrac i2|11\rangle\); \(0.750,\,0,\,0,\,0.250\); entangled (\(ad-bc\neq0\))`,
hint:String.raw`Work with the two amplitudes as complex numbers; probabilities are \(|\cdot|^2\). For (d), apply the CNOT to each basis part separately.`}
]},
"90.8":{
idea:String.raw`<p>Many exam questions in this course give no numbers: they say "derive", "show that" or "state and explain". This section collects the derivations from chapters 21 to 28 that keep coming back, each written out the way a marker wants to see it, so you can practise them from a blank page.</p>`,
body:String.raw`<p>Exams from other sections of this same course lean heavily on derivations. A typical question: "Use the Biot-Savart law to find \(B\) a distance \(r\) from a long straight wire, get the same result from Ampère's law, then find the force per unit length between two such wires." The answer is a formula, often followed by a limit check or a short number. Points are given for each stage, not only for the last line.</p>
<h3>How a derivation is marked</h3>
<div class="note"><span class="lab">Five things a full-marks answer has</span><ol><li><b>State the law</b> you start from, as an equation, and say what each symbol means.</li><li><b>Draw the figure</b>: coordinates, the element \(dq\) or \(d\vec l\), the distance \(r\), the point where you want the field. Give the symmetry argument in words ("the perpendicular parts cancel in pairs", "by symmetry \(E\) is radial and has the same size everywhere on the sphere").</li><li><b>Set up</b> the integral with its variable and limits, or pick the Gaussian surface or Amperian loop and say why it works.</li><li><b>Carry it out</b> cleanly, keeping vectors, directions and signs.</li><li><b>Check</b> units and at least one limit (far away it should look like a point charge; inside a conductor it should vanish).</li></ol></div>
<p>If you get stuck in step 4, steps 1 to 3 still earn most of the marks, so always write them down.</p>
<h3>Checklist: chapters 21 to 24</h3>
<div class="tablewrap"><table class="t"><tr><th>Ch</th><th>Derivations to know from memory</th><th>Here</th></tr>
<tr><td>21</td><td>field of a ring on its axis, and of a disk built from rings; field of a finite and an infinite line charge by integration</td><td>D1, D2</td></tr>
<tr><td>22</td><td>Gauss for a uniform sphere (inside and out), an infinite line and an infinite plane; the field \(\sigma/\epsilon_0\) just outside a conductor; why excess charge sits on a conductor's surface</td><td>D3, D4, D19</td></tr>
<tr><td>23</td><td>\(V(r)\) for a solid sphere and for concentric shells, by integrating \(E\); the pressure on a charged conductor surface</td><td>D3, D5, D6</td></tr>
<tr><td>24</td><td>\(U=Q^2/2C\) and \(u=\tfrac12\epsilon_0E^2\); \(C\) for spherical and cylindrical capacitors; series and parallel rules; field and bound charge with a dielectric</td><td>D7, D8, D9, D12</td></tr></table></div>
<h3>Checklist: chapters 25 to 28</h3>
<div class="tablewrap"><table class="t"><tr><th>Ch</th><th>Derivations to know from memory</th><th>Here</th></tr>
<tr><td>25</td><td>\(I=nqv_dA\), \(J=\sigma E\), and from them \(R=\rho L/A\)</td><td>D10</td></tr>
<tr><td>26</td><td>series and parallel resistors from Kirchhoff's rules; RC charging and discharging; the battery supplies twice the energy the capacitor stores</td><td>D11, D12</td></tr>
<tr><td>27</td><td>radius and period of a circular orbit (cyclotron); torque \(\vec\tau=\vec\mu\times\vec B\) and energy \(U=-\vec\mu\cdot\vec B\) of a loop</td><td>D13, D14</td></tr>
<tr><td>28</td><td>Biot-Savart for a straight segment and for a loop on its axis; Ampère for a thick wire, solenoid and toroid; force between parallel wires</td><td>D15 to D18</td></tr></table></div>
<h3>How to use this section</h3>
<p>Read the question, then write the whole derivation on paper from a blank page before you open any step. Then open the steps one at a time and compare, including the figure and the sentences of reasoning, not just the algebra. A derivation counts as known when you can do it twice, a few days apart, without looking. Most take 5 to 10 minutes on an exam, so time yourself.</p>
<p>Do these alongside the mock midterms (90.2, 90.3, 90.6): the mocks train speed with numbers, these train the "show that" questions.</p>`,
ptitle:"Derivations",
problems:[
{ref:"Derivation 1",title:"A ring on its axis, then a disk",size:"Derivation",
q:String.raw`<p>A thin ring of radius \(a\) carries charge \(Q\gt0\) spread uniformly.</p>
<figure class="figure"><svg viewBox="0 0 320 170" role="img" aria-label="A ring seen edge-on, its axis, a point P on the axis, and the field contributions from the top and bottom of the ring">
<ellipse class="s" cx="70" cy="85" rx="18" ry="55"/><line class="m" x1="40" y1="85" x2="310" y2="85"/>
<line class="m" x1="70" y1="85" x2="70" y2="30"/><text x="54" y="62">a</text>
<circle class="af" cx="70" cy="30" r="4"/><text x="78" y="26">dq</text><circle class="af" cx="70" cy="140" r="4"/>
<line class="m" x1="70" y1="30" x2="250" y2="85"/><line class="m" x1="70" y1="140" x2="250" y2="85"/>
<circle class="af" cx="250" cy="85" r="3"/><text x="244" y="78">P</text><text x="156" y="100">x</text>
<line class="a" x1="250" y1="85" x2="292" y2="98"/><path class="af" d="M298,100 L289.2,101.5 L291.6,93.9 Z"/>
<line class="a" x1="250" y1="85" x2="292" y2="72"/><path class="af" d="M298,70 L291.6,76.1 L289.2,68.5 Z"/>
<text x="296" y="120">dE</text></svg><figcaption>Opposite elements give contributions whose perpendicular parts cancel; the parts along the axis add.</figcaption></figure>
<ol class="parts"><li>Derive the electric field at a point on the axis a distance \(x\) from the centre.</li><li>Show that it vanishes at the centre and looks like a point charge for \(x\gg a\).</li><li>Find where on the axis the field is largest.</li><li>Use (a) to find the field on the axis of a uniformly charged disk of radius \(R\) and surface density \(\sigma\), and its limit as \(R\to\infty\).</li></ol>`,
steps:[String.raw`<p><b>State the law and use symmetry.</b> An element \(dq\) is a distance \(r=\sqrt{x^2+a^2}\) from P, so \(dE=k\,dq/(x^2+a^2)\). For every element there is one on the opposite side whose component perpendicular to the axis is equal and opposite, so only the axial components survive: \(dE_x=dE\cos\alpha\) with \(\cos\alpha=x/\sqrt{x^2+a^2}\).</p>`,
String.raw`<p><b>Integrate.</b> Every element has the same \(r\) and the same \(\alpha\), so they come out of the integral:
\[E_x=\frac{kx}{(x^2+a^2)^{3/2}}\int dq=\frac{kQx}{(x^2+a^2)^{3/2}}\]
directed along the axis, away from the ring for \(Q\gt0\).</p>`,
String.raw`<p><b>(b) Check the limits.</b> At \(x=0\) the factor \(x\) gives \(E=0\): every element's pull is cancelled by the opposite one. For \(x\gg a\), \((x^2+a^2)^{3/2}\approx x^3\), so \(E\approx kQ/x^2\), a point charge \(Q\), as it must be from far away.</p>`,
String.raw`<p><b>(c) Maximise.</b> \[\frac{dE_x}{dx}=kQ\,\frac{(x^2+a^2)-3x^2}{(x^2+a^2)^{5/2}}=0\ \Rightarrow\ x=\frac{a}{\sqrt2}\]
There \(E_{\max}=\dfrac{2kQ}{3\sqrt3\,a^2}\approx0.385\,kQ/a^2\).</p>`,
String.raw`<p><b>(d) Build the disk from rings.</b> A ring of radius \(r\), width \(dr\) has \(dQ=\sigma\,2\pi r\,dr\) and gives \(dE_x=\dfrac{k x\,\sigma 2\pi r\,dr}{(x^2+r^2)^{3/2}}\). Integrate from 0 to \(R\):
\[E_x=2\pi k\sigma x\left[\frac{-1}{\sqrt{x^2+r^2}}\right]_0^R=\frac{\sigma}{2\epsilon_0}\left(1-\frac{x}{\sqrt{x^2+R^2}}\right)\]
As \(R\to\infty\) this becomes \(\sigma/2\epsilon_0\), the infinite sheet, which you will meet again with Gauss's law in D4.</p>`],
ans:String.raw`(a) \(E_x=\dfrac{kQx}{(x^2+a^2)^{3/2}}\) along the axis; (b) \(0\) at the centre, \(kQ/x^2\) far away; (c) \(x=a/\sqrt2\), \(E_{\max}=2kQ/(3\sqrt3\,a^2)\); (d) \(\dfrac{\sigma}{2\epsilon_0}\left(1-\dfrac{x}{\sqrt{x^2+R^2}}\right)\to\dfrac{\sigma}{2\epsilon_0}\)`,
hint:String.raw`Cancel the perpendicular parts by symmetry before you integrate; then everything except \(dq\) is constant.`},

{ref:"Derivation 2",title:"A line charge by integration",size:"Derivation",
q:String.raw`<p>A thin rod lies on the \(y\)-axis from \(y=-L\) to \(y=+L\) with uniform charge per length \(\lambda\). Point P is on the \(x\)-axis at distance \(x\).</p><ol class="parts"><li>Set up and evaluate the integral for the field at P.</li><li>Show the result reduces to a point charge for \(x\gg L\).</li><li>Take \(L\to\infty\) to get the field of an infinite line charge.</li></ol>`,
steps:[String.raw`<p><b>Element and symmetry.</b> The element \(dq=\lambda\,dy\) at height \(y\) is a distance \(r=\sqrt{x^2+y^2}\) from P. The element at \(-y\) gives an equal \(y\)-component in the opposite direction, so \(E_y=0\). The \(x\)-component is \(dE_x=\dfrac{k\lambda\,dy}{x^2+y^2}\cdot\dfrac{x}{\sqrt{x^2+y^2}}\).</p>`,
String.raw`<p><b>Integrate.</b> With the standard integral \(\int\dfrac{dy}{(x^2+y^2)^{3/2}}=\dfrac{y}{x^2\sqrt{x^2+y^2}}\):
\[E_x=k\lambda x\int_{-L}^{L}\frac{dy}{(x^2+y^2)^{3/2}}=\frac{2k\lambda L}{x\sqrt{x^2+L^2}}\]
(Substituting \(y=x\tan\theta\) gives the same integral if you don't remember it.)</p>`,
String.raw`<p><b>(b) Far away.</b> For \(x\gg L\), \(\sqrt{x^2+L^2}\approx x\), so \(E\approx\dfrac{k(2\lambda L)}{x^2}=\dfrac{kQ}{x^2}\) with \(Q=2\lambda L\), the total charge.</p>`,
String.raw`<p><b>(c) Infinite line.</b> For \(L\gg x\), \(\sqrt{x^2+L^2}\approx L\), so
\[E=\frac{2k\lambda}{x}=\frac{\lambda}{2\pi\epsilon_0 x}\]
radially away from the line. The field falls off as \(1/x\), not \(1/x^2\), because the line is infinitely long. Gauss's law gives this in two lines (D4).</p>`],
ans:String.raw`(a) \(E_x=\dfrac{2k\lambda L}{x\sqrt{x^2+L^2}}\), \(E_y=0\); (b) \(kQ/x^2\) with \(Q=2\lambda L\); (c) \(E=\dfrac{\lambda}{2\pi\epsilon_0x}\)`,
hint:String.raw`Only the \(x\)-component survives; write \(\cos\) of the angle as \(x/r\).`},

{ref:"Derivation 3",title:"A uniform sphere: E and V everywhere",size:"Derivation",
q:String.raw`<p>An insulating sphere of radius \(R\) carries charge \(Q\) spread uniformly through its volume.</p><ol class="parts"><li>Use Gauss's law to find \(E(r)\) inside and outside.</li><li>Integrate to find \(V(r)\) everywhere, with \(V=0\) at infinity.</li><li>Find \(V\) at the centre and compare it with \(V\) at the surface.</li></ol>`,
steps:[String.raw`<p><b>State the law and the symmetry.</b> Gauss: \(\oint\vec E\cdot d\vec A=Q_{\text{encl}}/\epsilon_0\). The charge is spherically symmetric, so \(\vec E\) is radial and has the same size on any sphere centred on the charge. Use a concentric sphere of radius \(r\): the flux is \(E\cdot4\pi r^2\).</p>`,
String.raw`<p><b>Outside and inside.</b> For \(r\ge R\): \(Q_{\text{encl}}=Q\), so \(E=\dfrac{kQ}{r^2}\). For \(r\le R\): the enclosed fraction is the volume fraction, \(Q_{\text{encl}}=Q\,r^3/R^3\), so
\[E\cdot4\pi r^2=\frac{Qr^3}{\epsilon_0R^3}\ \Rightarrow\ E=\frac{kQr}{R^3}\]
The two agree at \(r=R\), and \(E\) rises linearly from zero at the centre.</p>`,
String.raw`<p><b>(b) Potential outside.</b> \(V(r)=-\int_\infty^r E\,dr=\dfrac{kQ}{r}\) for \(r\ge R\).</p>`,
String.raw`<p><b>Potential inside.</b> Start from the surface value and keep integrating inward:
\[V(r)=\frac{kQ}{R}-\int_R^r\frac{kQr'}{R^3}\,dr'=\frac{kQ}{2R^3}\left(3R^2-r^2\right)\]</p>`,
String.raw`<p><b>(c) Centre.</b> \(V(0)=\dfrac{3kQ}{2R}\), which is \(\tfrac32\) of the surface value \(kQ/R\). \(V\) is largest at the centre and continuous everywhere, as it must be when \(E\) is finite.</p>`],
ans:String.raw`(a) \(E=kQr/R^3\) for \(r\le R\), \(kQ/r^2\) for \(r\ge R\); (b) \(V=\dfrac{kQ}{2R^3}(3R^2-r^2)\) inside, \(kQ/r\) outside; (c) \(V(0)=3kQ/2R=1.5\,V(R)\)`,
hint:String.raw`Inside, only the charge within radius \(r\) counts. For \(V\) inside, integrate from infinity to \(R\) with the outside field, then from \(R\) to \(r\) with the inside field.`},

{ref:"Derivation 4",title:"Gauss for a line, a plane and a conductor",size:"Derivation",
q:String.raw`<p>Use Gauss's law, with a clearly drawn Gaussian surface and a symmetry argument each time, to derive:</p><ol class="parts"><li>the field of an infinite line charge \(\lambda\);</li><li>the field of an infinite thin sheet with charge density \(\sigma\);</li><li>the field just outside the surface of a conductor where the local surface charge density is \(\sigma\).</li><li>Explain why (b) and (c) differ by a factor of 2.</li></ol>`,
steps:[String.raw`<p><b>(a) Cylinder around the line.</b> By symmetry \(\vec E\) points radially away from the line and has the same size at a given distance \(r\). Take a coaxial cylinder of radius \(r\), length \(\ell\). The end caps have \(\vec E\) parallel to them, so zero flux; the side gives \(E\cdot2\pi r\ell\). Enclosed charge \(\lambda\ell\):
\[E\,2\pi r\ell=\frac{\lambda\ell}{\epsilon_0}\ \Rightarrow\ E=\frac{\lambda}{2\pi\epsilon_0 r}\]
the same as integrating in D2.</p>`,
String.raw`<p><b>(b) Pillbox through the sheet.</b> By symmetry \(\vec E\) is perpendicular to the sheet, pointing away on both sides, with equal size at equal distance. A pillbox of face area \(A\) straddling the sheet has flux \(EA\) through each face and none through its side:
\[2EA=\frac{\sigma A}{\epsilon_0}\ \Rightarrow\ E=\frac{\sigma}{2\epsilon_0}\]
independent of distance.</p>`,
String.raw`<p><b>(c) Pillbox with one face inside the metal.</b> In electrostatic equilibrium \(\vec E=0\) inside a conductor, and just outside \(\vec E\) is perpendicular to the surface (a tangential part would push charges along the surface). So only the outside face has flux:
\[EA=\frac{\sigma A}{\epsilon_0}\ \Rightarrow\ E=\frac{\sigma}{\epsilon_0}\]</p>`,
String.raw`<p><b>(d) Why the 2.</b> The isolated sheet sends half its field lines to each side. At a conductor's surface all the lines leave on the outside, because the rest of the conductor's charge arranges itself to cancel the field inside and double it outside. Check: a thin isolated metal plate with total charge \(\sigma_{\text{tot}}\) per area puts \(\sigma_{\text{tot}}/2\) on each face, and (c) gives \(\sigma_{\text{tot}}/2\epsilon_0\), the same as (b).</p>`],
ans:String.raw`(a) \(\lambda/2\pi\epsilon_0r\); (b) \(\sigma/2\epsilon_0\); (c) \(\sigma/\epsilon_0\), perpendicular to the surface; (d) at a conductor all the flux leaves on one side because \(E=0\) inside`,
hint:String.raw`Say why the flux through each part of the surface is either \(EA\) or zero. That sentence is where the marks are.`},

{ref:"Derivation 5",title:"Pressure on a charged conductor",size:"Derivation",
q:String.raw`<p>A conductor carries surface charge density \(\sigma\) at some point of its surface.</p><ol class="parts"><li>Show that the outward force per unit area on the surface charge is \(\sigma^2/2\epsilon_0=\tfrac12\epsilon_0E^2\), where \(E\) is the field just outside.</li><li>A soap bubble of radius \(R\) (treat it as a thin conducting shell) carries charge \(Q\). Find the electrostatic pressure on it, and confirm it with energy: \(F=-dU/dR\) at constant \(Q\).</li></ol>`,
steps:[String.raw`<p><b>Split the field into two parts.</b> Look at a tiny patch of the surface, charge \(\sigma\,dA\). Just outside, the total field is \(\sigma/\epsilon_0\); just inside, it is 0. Very close to the patch, the patch itself looks like an infinite sheet: it gives \(\sigma/2\epsilon_0\) outward on the outside and \(\sigma/2\epsilon_0\) inward on the inside. Everything else (the rest of the charge) must supply \(\sigma/2\epsilon_0\) outward on both sides, so that the sums are \(\sigma/\epsilon_0\) and 0.</p>`,
String.raw`<p><b>The patch feels only the other charges.</b> A charge exerts no net force on itself, so the patch is pushed by the field \(\sigma/2\epsilon_0\) of the rest:
\[dF=(\sigma\,dA)\frac{\sigma}{2\epsilon_0}\ \Rightarrow\ p=\frac{dF}{dA}=\frac{\sigma^2}{2\epsilon_0}=\frac12\epsilon_0E^2\]
It is outward whatever the sign of \(\sigma\), and equals the energy density just outside.</p>`,
String.raw`<p><b>(b) The bubble.</b> \(\sigma=Q/4\pi R^2\), so
\[p=\frac{1}{2\epsilon_0}\left(\frac{Q}{4\pi R^2}\right)^2=\frac{Q^2}{32\pi^2\epsilon_0R^4}\]
outward. A charged bubble expands slightly.</p>`,
String.raw`<p><b>Energy check.</b> The shell's energy is \(U=\dfrac{Q^2}{2C}=\dfrac{Q^2}{8\pi\epsilon_0R}\). At constant \(Q\), \(F=-\dfrac{dU}{dR}=\dfrac{Q^2}{8\pi\epsilon_0R^2}\), outward. Divided by the area \(4\pi R^2\) this is \(\dfrac{Q^2}{32\pi^2\epsilon_0R^4}\), the same.</p>`],
ans:String.raw`(a) \(p=\sigma^2/2\epsilon_0=\tfrac12\epsilon_0E^2\), outward; (b) \(p=\dfrac{Q^2}{32\pi^2\epsilon_0R^4}\), matching \(-\dfrac{1}{4\pi R^2}\dfrac{dU}{dR}\)`,
hint:String.raw`The surface charge sits where the field jumps from 0 to \(\sigma/\epsilon_0\); it feels the average, \(\sigma/2\epsilon_0\).`},

{ref:"Derivation 6",title:"Two concentric shells",size:"Derivation",
q:String.raw`<p>Two thin concentric spherical shells: radius \(a\) with charge \(q_a\), radius \(b\gt a\) with charge \(q_b\).</p>
<figure class="figure"><svg viewBox="0 0 240 200" role="img" aria-label="Two concentric circles, inner radius a and outer radius b"><circle class="s" cx="120" cy="100" r="40"/><circle class="s" cx="120" cy="100" r="80"/><circle class="af" cx="120" cy="100" r="2"/><line class="m" x1="120" y1="100" x2="148" y2="72"/><text x="126" y="80">a</text><line class="m" x1="120" y1="100" x2="200" y2="100"/><text x="176" y="94">b</text><text x="100" y="152">q<tspan font-size="9.8" dy="3.2">a</tspan></text><text x="190" y="40">q<tspan font-size="9.8" dy="3.2">b</tspan></text></svg><figcaption>Inner shell \(q_a\) at radius \(a\); outer shell \(q_b\) at radius \(b\).</figcaption></figure>
<ol class="parts"><li>Find \(E(r)\) in the three regions.</li><li>Find \(V(r)\) in the three regions (\(V=0\) at infinity).</li><li>Show that \(V_a-V_b\) does not depend on \(q_b\). What happens if the shells are joined by a wire?</li></ol>`,
steps:[String.raw`<p><b>(a) Gauss on concentric spheres.</b> Symmetry makes \(\vec E\) radial. A sphere of radius \(r\) encloses 0 for \(r\lt a\), \(q_a\) for \(a\lt r\lt b\), and \(q_a+q_b\) for \(r\gt b\):
\[E=0,\qquad E=\frac{kq_a}{r^2},\qquad E=\frac{k(q_a+q_b)}{r^2}\]</p>`,
String.raw`<p><b>(b) Integrate inward from infinity.</b> Outside: \(V=\dfrac{k(q_a+q_b)}{r}\) for \(r\ge b\). Between, add \(-\int_b^r kq_a/r'^2\,dr'\):
\[V=\frac{kq_a}{r}+\frac{kq_b}{b}\quad(a\le r\le b)\]
Inside, \(E=0\) so \(V\) stays at its value at \(a\): \(V=\dfrac{kq_a}{a}+\dfrac{kq_b}{b}\) for \(r\le a\). A quick cross-check: each shell contributes \(kq/r\) outside itself and the constant \(kq/R\) inside itself, and the potentials just add.</p>`,
String.raw`<p><b>(c) The difference.</b> \[V_a-V_b=kq_a\left(\frac1a-\frac1b\right)\]
The outer shell's potential is the same constant everywhere inside it, so it cancels. If \(q_a\gt0\) the inner shell is at the higher potential, so when a wire joins them positive charge flows outward until \(V_a=V_b\), which needs \(q_a=0\): all the charge ends up on the outer shell, whatever \(q_b\) was. This is how a Van de Graaff generator keeps piling charge onto its dome.</p>`],
ans:String.raw`(a) \(0\); \(kq_a/r^2\); \(k(q_a+q_b)/r^2\); (b) \(kq_a/a+kq_b/b\); \(kq_a/r+kq_b/b\); \(k(q_a+q_b)/r\); (c) \(V_a-V_b=kq_a(1/a-1/b)\); joined, all the charge moves to the outer shell`,
hint:String.raw`Superpose: a single shell gives \(kq/r\) outside and \(kq/R\) inside.`},

{ref:"Derivation 7",title:"Energy in a capacitor and in the field",size:"Derivation",
q:String.raw`<ol class="parts"><li>Show that the work to charge a capacitor \(C\) from 0 to \(Q\) is \(U=Q^2/2C=\tfrac12CV^2=\tfrac12QV\).</li><li>For a parallel-plate capacitor (area \(A\), gap \(d\), vacuum), show that this energy equals \(\tfrac12\epsilon_0E^2\) times the volume between the plates.</li><li>Check (a) a second way: find the force between the plates and the work to pull them from 0 to \(d\) apart at fixed \(Q\).</li></ol>`,
steps:[String.raw`<p><b>(a) Move charge in small bits.</b> When the capacitor holds \(q\), its voltage is \(v=q/C\). Moving the next \(dq\) from the negative to the positive plate takes work \(dW=v\,dq=(q/C)\,dq\). Add up:
\[U=\int_0^Q\frac{q}{C}\,dq=\frac{Q^2}{2C}=\frac12CV^2=\frac12QV\]
The \(\tfrac12\) appears because the voltage grows from 0 to \(V\) while you charge it.</p>`,
String.raw`<p><b>(b) Rewrite in terms of the field.</b> For parallel plates \(C=\epsilon_0A/d\) and \(V=Ed\):
\[U=\frac12\frac{\epsilon_0A}{d}(Ed)^2=\frac12\epsilon_0E^2\,(Ad)\]
\(Ad\) is the volume where the field is, so the energy per volume is \(u=\tfrac12\epsilon_0E^2\). This result is general: any electric field stores this energy density.</p>`,
String.raw`<p><b>(c) Force between plates.</b> Each plate sits in the field of the other plate only, \(\sigma/2\epsilon_0\) (not \(\sigma/\epsilon_0\), see D5). So \(F=Q\dfrac{\sigma}{2\epsilon_0}=\dfrac{Q^2}{2\epsilon_0A}\), attractive and independent of the gap. The work to pull them from touching to a gap \(d\) is
\[W=Fd=\frac{Q^2d}{2\epsilon_0A}=\frac{Q^2}{2C}\]
the same as (a).</p>`],
ans:String.raw`(a) \(U=Q^2/2C\); (b) \(U=\tfrac12\epsilon_0E^2(Ad)\Rightarrow u=\tfrac12\epsilon_0E^2\); (c) \(F=Q^2/2\epsilon_0A\), \(W=Fd=Q^2/2C\)`,
hint:String.raw`The voltage while charging is \(q/C\), not the final \(V\).`},

{ref:"Derivation 8",title:"Spherical and cylindrical capacitors",size:"Derivation",
q:String.raw`<ol class="parts"><li>Two concentric conducting spheres, radii \(a\lt b\), carry \(+Q\) and \(-Q\). Derive \(C\). Check the limits \(b\to\infty\) and \(b-a=d\ll a\).</li><li>Two coaxial conducting cylinders, radii \(a\lt b\), length \(L\), carry \(+Q\) and \(-Q\). Derive \(C\).</li><li>For the cylinder, integrate \(u=\tfrac12\epsilon_0E^2\) over the volume between them and check you get \(Q^2/2C\).</li></ol>`,
steps:[String.raw`<p><b>Recipe.</b> Assume charges \(\pm Q\), find \(E\) between the conductors with Gauss, integrate to get \(V_{ab}\), then \(C=Q/V_{ab}\). The answer must depend only on geometry.</p>`,
String.raw`<p><b>(a) Spheres.</b> Between them \(E=kQ/r^2\), so
\[V_{ab}=\int_a^b\frac{kQ}{r^2}dr=kQ\frac{b-a}{ab}\ \Rightarrow\ C=\frac{4\pi\epsilon_0ab}{b-a}\]
For \(b\to\infty\): \(C\to4\pi\epsilon_0a\), an isolated sphere. For \(b-a=d\ll a\): \(C\approx\dfrac{4\pi\epsilon_0a^2}{d}=\dfrac{\epsilon_0A}{d}\), parallel plates, as a thin gap should look.</p>`,
String.raw`<p><b>(b) Cylinders.</b> With \(\lambda=Q/L\), Gauss gives \(E=\dfrac{\lambda}{2\pi\epsilon_0r}\) between them, so
\[V_{ab}=\frac{\lambda}{2\pi\epsilon_0}\ln\frac ba\ \Rightarrow\ C=\frac{2\pi\epsilon_0L}{\ln(b/a)}\]</p>`,
String.raw`<p><b>(c) Energy in the field.</b> A shell of radius \(r\), thickness \(dr\) has volume \(2\pi rL\,dr\):
\[U=\int_a^b\frac12\epsilon_0\left(\frac{\lambda}{2\pi\epsilon_0r}\right)^22\pi rL\,dr=\frac{\lambda^2L}{4\pi\epsilon_0}\ln\frac ba\]
and \(\dfrac{Q^2}{2C}=\dfrac{\lambda^2L^2\ln(b/a)}{4\pi\epsilon_0L}\) is the same.</p>`],
ans:String.raw`(a) \(C=\dfrac{4\pi\epsilon_0ab}{b-a}\), \(\to4\pi\epsilon_0a\) and \(\to\epsilon_0A/d\); (b) \(C=\dfrac{2\pi\epsilon_0L}{\ln(b/a)}\); (c) \(U=\dfrac{\lambda^2L}{4\pi\epsilon_0}\ln\dfrac ba=\dfrac{Q^2}{2C}\)`,
hint:String.raw`Only the field between the conductors matters for \(V_{ab}\).`},

{ref:"Derivation 9",title:"A dielectric: field and bound charge",size:"Derivation",
q:String.raw`<p>A parallel-plate capacitor has free charge density \(\pm\sigma\) on its plates and is completely filled with a dielectric of constant \(K\).</p><ol class="parts"><li>The field inside is measured to be \(E=E_0/K\), where \(E_0=\sigma/\epsilon_0\). Use Gauss's law to find the induced (bound) surface charge density \(\sigma_i\) on the dielectric's faces.</li><li>Show \(C=KC_0\) and that the energy density is \(\tfrac12K\epsilon_0E^2\).</li><li>The dielectric is slid in (i) with the capacitor isolated, (ii) with a battery connected. Does the stored energy go up or down, by what factor?</li></ol>`,
steps:[String.raw`<p><b>(a) Pillbox including both charges.</b> A pillbox with one face in the plate and one in the dielectric encloses the free charge \(\sigma A\) and the bound charge \(-\sigma_iA\) on the dielectric's face (opposite sign, pulled toward the plate). Gauss:
\[EA=\frac{(\sigma-\sigma_i)A}{\epsilon_0}\ \text{with}\ E=\frac{\sigma}{K\epsilon_0}\ \Rightarrow\ \sigma_i=\sigma\left(1-\frac1K\right)\]
\(\sigma_i\) is less than \(\sigma\) and goes to 0 for \(K=1\). The same idea is Gauss's law in a dielectric: \(\oint K\vec E\cdot d\vec A=Q_{\text{free}}/\epsilon_0\).</p>`,
String.raw`<p><b>(b) Capacitance and energy.</b> The same free \(Q\) now gives a voltage \(V=Ed=V_0/K\), so \(C=Q/V=KC_0=K\epsilon_0A/d\). Then \(U=\tfrac12CV^2=\tfrac12K\epsilon_0E^2(Ad)\), so \(u=\tfrac12K\epsilon_0E^2\).</p>`,
String.raw`<p><b>(c) Which quantity is fixed?</b> (i) Isolated: \(Q\) fixed, \(U=Q^2/2C\) becomes \(U_0/K\): it drops, and the field does positive work pulling the slab in. (ii) Battery connected: \(V\) fixed, \(U=\tfrac12CV^2\) becomes \(KU_0\): it rises, because the battery pushes in more charge (it supplies \(2\times\) the energy gain; the extra half is the work on the slab).</p>`],
ans:String.raw`(a) \(\sigma_i=\sigma(1-1/K)\); (b) \(C=KC_0\), \(u=\tfrac12K\epsilon_0E^2\); (c) isolated: \(U\to U_0/K\) (down); with battery: \(U\to KU_0\) (up)`,
hint:String.raw`The total enclosed charge is free plus bound; the field it produces is the reduced field \(E_0/K\).`},

{ref:"Derivation 10",title:"From drift speed to R = ρL/A",size:"Derivation",
q:String.raw`<p>A wire of length \(L\) and cross-section \(A\) has \(n\) free charges per volume, each of charge \(q\), drifting at speed \(v_d\).</p><ol class="parts"><li>Show that \(I=nqv_dA\) and \(J=nqv_d\).</li><li>With the microscopic Ohm's law \(\vec J=\sigma\vec E\) (\(\sigma=1/\rho\)), show that the wire's resistance is \(R=\rho L/A\).</li><li>A copper wire (\(n=8.5\times10^{28}\,\text{m}^{-3}\)) of cross-section \(1.00\,\text{mm}^2\) carries \(2.00\,\text{A}\). Find \(v_d\).</li></ol>`,
steps:[String.raw`<p><b>(a) Count what crosses.</b> In time \(dt\) every carrier within a distance \(v_d\,dt\) of a cross-section passes it. That is a volume \(Av_d\,dt\) containing \(nAv_d\,dt\) carriers, so \(dQ=nqAv_d\,dt\) and
\[I=\frac{dQ}{dt}=nqv_dA,\qquad J=\frac IA=nqv_d\]</p>`,
String.raw`<p><b>(b) Uniform field in a uniform wire.</b> The field along the wire is \(E=V/L\). Then \(J=\sigma E=\dfrac{V}{\rho L}\), and \(I=JA=\dfrac{VA}{\rho L}\). So
\[V=I\,\frac{\rho L}{A}\ \Rightarrow\ R=\frac{\rho L}{A}\]
Longer wires resist more (more field length to push through), thicker wires less (more parallel paths).</p>`,
String.raw`<p><b>(c) Numbers.</b> \[v_d=\frac{I}{nqA}=\frac{2.00}{(8.5\times10^{28})(1.60\times10^{-19})(1.00\times10^{-6})}=1.47\times10^{-4}\,\text{m/s}\]
About a tenth of a millimetre per second. The current starts almost instantly because the field sets up along the wire at nearly light speed, not because the carriers move fast.</p>`],
ans:String.raw`(a) \(I=nqv_dA\), \(J=nqv_d\); (b) \(R=\rho L/A\); (c) \(v_d=1.47\times10^{-4}\,\text{m/s}\)`,
hint:String.raw`Picture a cylinder of length \(v_d\,dt\) behind the cross-section: all its carriers get through in \(dt\).`},

{ref:"Derivation 11",title:"Charging an RC circuit: where half the energy goes",size:"Derivation",
q:String.raw`<p>An ideal battery \(\mathcal E\), a resistor \(R\) and an uncharged capacitor \(C\) are connected in series at \(t=0\).</p><ol class="parts"><li>Write the loop equation and solve it for \(q(t)\) and \(i(t)\).</li><li>Show that by the time the capacitor is full, the battery has supplied \(C\mathcal E^2\), the capacitor stores \(\tfrac12C\mathcal E^2\), and the resistor has dissipated \(\tfrac12C\mathcal E^2\), whatever \(R\) is.</li><li>The battery is removed and the capacitor discharges through \(R\). Find \(q(t)\).</li></ol>`,
steps:[String.raw`<p><b>(a) Loop rule.</b> Going around the loop in the direction of the current: \(\mathcal E-iR-\dfrac qC=0\) with \(i=dq/dt\). Separate variables:
\[\frac{dq}{C\mathcal E-q}=\frac{dt}{RC}\ \Rightarrow\ -\ln\frac{C\mathcal E-q}{C\mathcal E}=\frac{t}{RC}\]
using \(q(0)=0\).</p>`,
String.raw`<p><b>Solution.</b> \[q(t)=C\mathcal E\left(1-e^{-t/RC}\right),\qquad i(t)=\frac{dq}{dt}=\frac{\mathcal E}{R}e^{-t/RC}\]
The time constant is \(\tau=RC\). At \(t=0\) the empty capacitor acts like a wire (\(i=\mathcal E/R\)); at long times it acts like a break (\(i\to0\)).</p>`,
String.raw`<p><b>(b) Energy bookkeeping.</b> The battery moves the final charge \(Q_f=C\mathcal E\) through \(\mathcal E\): \(W_{\text{bat}}=\int\mathcal E\,i\,dt=\mathcal EQ_f=C\mathcal E^2\). The capacitor stores \(\tfrac12C\mathcal E^2\) (D7). The resistor dissipates
\[\int_0^\infty i^2R\,dt=\frac{\mathcal E^2}{R}\int_0^\infty e^{-2t/RC}dt=\frac{\mathcal E^2}{R}\cdot\frac{RC}{2}=\frac12C\mathcal E^2\]
\(R\) cancels: a small \(R\) gives a big current for a short time, a large \(R\) a small current for a long time, and the heat is the same.</p>`,
String.raw`<p><b>(c) Discharge.</b> Now \(-iR-q/C=0\) with \(i=dq/dt\), so \(dq/q=-dt/RC\) and \(q(t)=Q_0e^{-t/RC}\), with \(Q_0=C\mathcal E\). All of \(\tfrac12C\mathcal E^2\) ends up as heat in \(R\).</p>`],
ans:String.raw`(a) \(q=C\mathcal E(1-e^{-t/RC})\), \(i=(\mathcal E/R)e^{-t/RC}\); (b) \(C\mathcal E^2=\tfrac12C\mathcal E^2+\tfrac12C\mathcal E^2\); (c) \(q=Q_0e^{-t/RC}\)`,
hint:String.raw`Write \(\mathcal E-iR-q/C=0\), then separate \(q\) and \(t\).`},

{ref:"Derivation 12",title:"Series and parallel from Kirchhoff",size:"Derivation",
q:String.raw`<p>Using only the junction rule, the loop rule and \(V=IR\) or \(Q=CV\), derive:</p><ol class="parts"><li>the equivalent resistance of \(R_1\) and \(R_2\) in series, and in parallel;</li><li>the equivalent capacitance of \(C_1\) and \(C_2\) in parallel, and in series, explaining why capacitors in series carry equal charge;</li><li>the current divider: how a current \(I\) splits between \(R_1\) and \(R_2\) in parallel.</li></ol>`,
steps:[String.raw`<p><b>(a) Resistors in series.</b> No junction between them, so the same \(I\) goes through both. The loop rule says the voltages add: \(V=IR_1+IR_2\), so \(R_{\text{eq}}=R_1+R_2\).</p>`,
String.raw`<p><b>Resistors in parallel.</b> Both connect the same two nodes, so both have voltage \(V\). The junction rule says the currents add: \(I=\dfrac V{R_1}+\dfrac V{R_2}\), so \(\dfrac1{R_{\text{eq}}}=\dfrac1{R_1}+\dfrac1{R_2}\).</p>`,
String.raw`<p><b>(b) Capacitors.</b> Parallel: same \(V\), charges add, \(Q=C_1V+C_2V\), so \(C_{\text{eq}}=C_1+C_2\). Series: the inner plates of \(C_1\) and \(C_2\) and the wire between them form an isolated piece that started neutral, so if one plate gets \(-Q\) the other gets \(+Q\): both capacitors hold the same \(Q\). Voltages add: \(V=\dfrac Q{C_1}+\dfrac Q{C_2}\), so \(\dfrac1{C_{\text{eq}}}=\dfrac1{C_1}+\dfrac1{C_2}\). The rules are the "opposite" of resistors because \(V=Q/C\) while \(V=IR\).</p>`,
String.raw`<p><b>(c) Current divider.</b> The parallel voltage is \(V=IR_{\text{eq}}=I\dfrac{R_1R_2}{R_1+R_2}\), so
\[I_1=\frac V{R_1}=I\frac{R_2}{R_1+R_2},\qquad I_2=I\frac{R_1}{R_1+R_2}\]
More current takes the smaller resistance.</p>`],
ans:String.raw`(a) \(R_1+R_2\); \(R_1R_2/(R_1+R_2)\); (b) parallel \(C_1+C_2\), series \(C_1C_2/(C_1+C_2)\), equal \(Q\) because the middle piece is isolated and neutral; (c) \(I_1=IR_2/(R_1+R_2)\)`,
hint:String.raw`Ask first: what is the same for both elements, the current (or charge) or the voltage?`},

{ref:"Derivation 13",title:"Torque on a current loop",size:"Derivation",
q:String.raw`<p>A rectangular loop with sides \(a\) and \(b\) carries current \(I\) in a uniform field \(\vec B\). It can turn about an axis through its centre parallel to the sides of length \(a\), which stay perpendicular to \(\vec B\). The loop's normal (right-hand rule with the current) makes angle \(\phi\) with \(\vec B\).</p><ol class="parts"><li>Find the force on each side and show the net force is zero.</li><li>Show the torque is \(\tau=IAB\sin\phi\), i.e. \(\vec\tau=\vec\mu\times\vec B\) with \(\vec\mu=IA\hat n\).</li><li>Show the potential energy is \(U=-\vec\mu\cdot\vec B\). Which orientation is stable?</li></ol>`,
steps:[String.raw`<p><b>(a) Forces from \(\vec F=I\vec L\times\vec B\).</b> The two sides of length \(a\) are perpendicular to \(\vec B\) and carry opposite currents, so they feel forces \(IaB\) in opposite directions. The two sides of length \(b\) make angle \(90^\circ-\phi\) with \(\vec B\); they feel equal and opposite forces \(IbB\cos\phi\) along the rotation axis, on the same line. All four forces add to zero: a uniform field exerts no net force on a closed loop.</p>`,
String.raw`<p><b>(b) Torque.</b> The \(b\)-side forces act along one line, so they give no torque. The \(a\)-side forces are equal, opposite and not on the same line: each has lever arm \((b/2)\sin\phi\) about the axis, and both turn the loop the same way:
\[\tau=2\,(IaB)\frac b2\sin\phi=I(ab)B\sin\phi=IAB\sin\phi\]
With \(\vec\mu=IA\hat n\) this is \(\vec\tau=\vec\mu\times\vec B\). Any flat loop can be cut into thin rectangles whose inner currents cancel, so the result holds for any shape, and for \(N\) turns \(\mu=NIA\).</p>`,
String.raw`<p><b>(c) Energy.</b> The torque tends to decrease \(\phi\). The work you do turning it from \(90^\circ\) to \(\phi\) is
\[U(\phi)=\int_{90^\circ}^{\phi}\mu B\sin\phi'\,d\phi'=-\mu B\cos\phi=-\vec\mu\cdot\vec B\]
Minimum at \(\phi=0\) (\(\vec\mu\) along \(\vec B\)): stable. Maximum at \(\phi=180^\circ\): unstable. This is how a compass needle and a motor coil behave.</p>`],
ans:String.raw`(a) \(IaB\) on the \(a\)-sides, \(IbB\cos\phi\) on the \(b\)-sides, net force 0; (b) \(\tau=IAB\sin\phi\), \(\vec\tau=\vec\mu\times\vec B\); (c) \(U=-\mu B\cos\phi\), stable when \(\vec\mu\parallel\vec B\)`,
hint:String.raw`Draw the loop edge-on, looking along the rotation axis: the two \(a\)-sides become dots with forces up and down.`},

{ref:"Derivation 14",title:"Cyclotron radius, period and energy",size:"Derivation",
q:String.raw`<p>A particle of charge \(q\) and mass \(m\) moves with speed \(v\) perpendicular to a uniform field \(B\).</p><ol class="parts"><li>Show that it moves in a circle and derive the radius and the period. Show the period does not depend on \(v\).</li><li>In a cyclotron the dees have radius \(R\). Find the kinetic energy of the particle when it leaves.</li><li>For a proton with \(B=1.50\,\text{T}\) and \(R=0.500\,\text{m}\), find the frequency and the exit energy in MeV.</li><li>What path does it follow if \(\vec v\) also has a component along \(\vec B\)?</li></ol>`,
steps:[String.raw`<p><b>(a) The force is always perpendicular to \(\vec v\).</b> \(\vec F=q\vec v\times\vec B\) does no work, so the speed is constant, and its size \(|q|vB\) is constant: that is uniform circular motion. Newton's second law with the centripetal acceleration:
\[|q|vB=\frac{mv^2}{r}\ \Rightarrow\ r=\frac{mv}{|q|B}\]</p>`,
String.raw`<p><b>Period.</b> \[T=\frac{2\pi r}{v}=\frac{2\pi m}{|q|B},\qquad f=\frac{|q|B}{2\pi m}\]
\(v\) cancels: a faster particle runs a bigger circle in the same time. That is why a cyclotron can use a fixed-frequency voltage.</p>`,
String.raw`<p><b>(b) Exit energy.</b> At the edge \(r=R\), so \(v=|q|BR/m\) and
\[K=\frac12mv^2=\frac{q^2B^2R^2}{2m}\]</p>`,
String.raw`<p><b>(c) Numbers.</b> \(f=\dfrac{(1.60\times10^{-19})(1.50)}{2\pi(1.67\times10^{-27})}=2.29\times10^7\,\text{Hz}=22.9\,\text{MHz}\). \(K=\dfrac{(1.60\times10^{-19})^2(1.50)^2(0.500)^2}{2(1.67\times10^{-27})}=4.31\times10^{-12}\,\text{J}=26.9\,\text{MeV}\). The exit speed is \(7.19\times10^7\,\text{m/s}\approx0.24c\), so the non-relativistic formulas are still roughly fine.</p>`,
String.raw`<p><b>(d) Helix.</b> The component along \(\vec B\) feels no force and stays constant, while the perpendicular part still circles with the same \(r\) (using \(v_\perp\)) and \(T\). The path is a helix of pitch \(v_\parallel T\).</p>`],
ans:String.raw`(a) \(r=mv/|q|B\), \(T=2\pi m/|q|B\); (b) \(K=q^2B^2R^2/2m\); (c) \(22.9\,\text{MHz}\), \(4.31\times10^{-12}\,\text{J}=26.9\,\text{MeV}\); (d) a helix with pitch \(v_\parallel T\)`,
hint:String.raw`Set the magnetic force equal to \(mv^2/r\).`},

{ref:"Derivation 15",title:"Biot-Savart: a straight segment and a square loop",size:"Derivation",
q:String.raw`<p>A straight wire on the \(y\)-axis runs from \(y_1\) to \(y_2\) and carries current \(I\) in the \(+y\) direction. P is on the \(x\)-axis at distance \(x\).</p>
<figure class="figure"><svg viewBox="0 0 300 200" role="img" aria-label="A vertical wire segment, an element dl on it, and a point P at perpendicular distance x"><line class="s" x1="80" y1="30" x2="80" y2="170"/><path class="af" d="M80,22 L75,32 L85,32 Z"/><text x="88" y="34">I</text><text x="44" y="34">y<tspan font-size="9.8" dy="3.2">2</tspan></text><text x="44" y="174">y<tspan font-size="9.8" dy="3.2">1</tspan></text><line class="a" x1="80" y1="70" x2="80" y2="52"/><text x="88" y="64">dl</text><line class="m" x1="80" y1="60" x2="240" y2="110"/><line class="m" x1="80" y1="110" x2="240" y2="110"/><circle class="af" cx="240" cy="110" r="3"/><text x="246" y="114">P</text><text x="150" y="126">x</text><text x="150" y="80">r</text></svg><figcaption>The element \(d\vec l\) at height \(y\) is a distance \(r=\sqrt{x^2+y^2}\) from P.</figcaption></figure>
<ol class="parts"><li>Derive \(B\) at P.</li><li>Take the infinite-wire limit.</li><li>Find \(B\) at the centre of a square loop of side \(s\) carrying \(I\).</li></ol>`,
steps:[String.raw`<p><b>State the law.</b> \(d\vec B=\dfrac{\mu_0}{4\pi}\dfrac{I\,d\vec l\times\hat r}{r^2}\). Every element gives \(d\vec B\) in the same direction (by the right-hand rule, \(-z\), into the page for this figure), so the magnitudes just add. \(|d\vec l\times\hat r|=dy\sin\theta\), where \(\theta\) is the angle between \(d\vec l\) and \(\hat r\), and \(\sin\theta=x/r\).</p>`,
String.raw`<p><b>(a) Integrate.</b> \[B=\frac{\mu_0I}{4\pi}\int_{y_1}^{y_2}\frac{x\,dy}{(x^2+y^2)^{3/2}}=\frac{\mu_0I}{4\pi x}\left[\frac{y_2}{\sqrt{x^2+y_2^2}}-\frac{y_1}{\sqrt{x^2+y_1^2}}\right]\]
Each bracket term is the sine of the angle from P's perpendicular to that end of the wire.</p>`,
String.raw`<p><b>(b) Infinite wire.</b> Let \(y_2\to\infty\), \(y_1\to-\infty\): the bracket goes to \(1-(-1)=2\), so \(B=\dfrac{\mu_0I}{2\pi x}\), circling the wire.</p>`,
String.raw`<p><b>(c) Square loop.</b> The centre is \(x=s/2\) from each side, and each side runs from \(-s/2\) to \(s/2\): the bracket is \(2\cdot\dfrac{s/2}{\sqrt{s^2/2}}=\sqrt2\). One side gives \(\dfrac{\mu_0I}{4\pi(s/2)}\sqrt2=\dfrac{\sqrt2\mu_0I}{2\pi s}\), and all four point the same way:
\[B=\frac{2\sqrt2\,\mu_0I}{\pi s}\approx\frac{0.900\,\mu_0I}{s}\]
A circle of diameter \(s\) gives \(\mu_0I/s\), a little more, because the square's corners are farther from the centre.</p>`],
ans:String.raw`(a) \(B=\dfrac{\mu_0I}{4\pi x}\left[\dfrac{y_2}{\sqrt{x^2+y_2^2}}-\dfrac{y_1}{\sqrt{x^2+y_1^2}}\right]\); (b) \(\mu_0I/2\pi x\); (c) \(2\sqrt2\mu_0I/\pi s\approx0.900\,\mu_0I/s\)`,
hint:String.raw`Use \(\sin\theta=x/r\) and the same integral as the line charge in D2.`},

{ref:"Derivation 16",title:"Biot-Savart: a loop on its axis",size:"Derivation",
q:String.raw`<p>A circular loop of radius \(a\) carries current \(I\).</p><ol class="parts"><li>Derive \(B\) on the axis at distance \(x\) from the centre.</li><li>Give the field at the centre and for \(N\) tightly wound turns.</li><li>Show that far away \(B\approx\dfrac{\mu_0}{2\pi}\dfrac{\mu}{x^3}\) with \(\mu=I\pi a^2\), and compare with an electric dipole.</li></ol>`,
steps:[String.raw`<p><b>Each element.</b> Every \(d\vec l\) is perpendicular to the line \(\hat r\) to P, and \(r=\sqrt{x^2+a^2}\), so \(dB=\dfrac{\mu_0I\,dl}{4\pi(x^2+a^2)}\). \(d\vec B\) is perpendicular to both \(d\vec l\) and \(\hat r\), so it tilts away from the axis.</p>`,
String.raw`<p><b>Symmetry.</b> The element on the opposite side gives a \(d\vec B\) with the opposite perpendicular part, so only the axial parts survive: \(dB_x=dB\cdot\dfrac{a}{\sqrt{x^2+a^2}}\) (the angle between \(d\vec B\) and the axis equals the angle between \(\hat r\) and the plane of the loop).</p>`,
String.raw`<p><b>(a) Integrate.</b> Everything is constant around the loop, and \(\oint dl=2\pi a\):
\[B_x=\frac{\mu_0Ia}{4\pi(x^2+a^2)^{3/2}}\,2\pi a=\frac{\mu_0Ia^2}{2(x^2+a^2)^{3/2}}\]
along the axis, direction by the right-hand rule (curl fingers with the current, thumb gives \(\vec B\)).</p>`,
String.raw`<p><b>(b) Centre and N turns.</b> At \(x=0\): \(B=\dfrac{\mu_0I}{2a}\). \(N\) turns multiply by \(N\): \(B=\dfrac{\mu_0NIa^2}{2(x^2+a^2)^{3/2}}\).</p>`,
String.raw`<p><b>(c) Far away.</b> For \(x\gg a\): \(B\approx\dfrac{\mu_0Ia^2}{2x^3}=\dfrac{\mu_0}{2\pi}\dfrac{I\pi a^2}{x^3}=\dfrac{\mu_0}{2\pi}\dfrac{\mu}{x^3}\). An electric dipole on its axis gives \(E=\dfrac{1}{2\pi\epsilon_0}\dfrac{p}{x^3}\): the same \(1/x^3\) shape with \(\mu_0\leftrightarrow1/\epsilon_0\), \(\mu\leftrightarrow p\). That is why a small loop is called a magnetic dipole.</p>`],
ans:String.raw`(a) \(B=\dfrac{\mu_0Ia^2}{2(x^2+a^2)^{3/2}}\); (b) \(\mu_0I/2a\), times \(N\) for \(N\) turns; (c) \(\dfrac{\mu_0\mu}{2\pi x^3}\), like \(E=\dfrac{p}{2\pi\epsilon_0x^3}\)`,
hint:String.raw`Same symmetry trick as the charged ring in D1: cancel the perpendicular parts first.`},

{ref:"Derivation 17",title:"Ampère's law: thick wire, solenoid, toroid",size:"Derivation",
q:String.raw`<p>State Ampère's law, then use it, with a sketch of each Amperian loop, to derive:</p><ol class="parts"><li>\(B(r)\) inside and outside a long straight wire of radius \(R\) with current \(I\) spread uniformly over its cross-section;</li><li>\(B\) inside a long solenoid with \(n\) turns per length;</li><li>\(B\) inside a toroid of \(N\) turns, at distance \(r\) from its centre, and outside it.</li></ol>`,
steps:[String.raw`<p><b>The law.</b> \(\oint\vec B\cdot d\vec l=\mu_0I_{\text{encl}}\): the line integral of \(\vec B\) around any closed loop equals \(\mu_0\) times the current through any surface bounded by the loop, with sign by the right-hand rule. It always holds (for steady currents), but it gives \(B\) only when symmetry makes \(B\) constant along the loop.</p>`,
String.raw`<p><b>(a) Thick wire.</b> By symmetry \(\vec B\) circles the axis with a size depending only on \(r\). Use a circle of radius \(r\): \(\oint=B\,2\pi r\). Outside, \(I_{\text{encl}}=I\): \(B=\dfrac{\mu_0I}{2\pi r}\). Inside, \(I_{\text{encl}}=I\,r^2/R^2\):
\[B\,2\pi r=\mu_0I\frac{r^2}{R^2}\ \Rightarrow\ B=\frac{\mu_0Ir}{2\pi R^2}\]
rising linearly to the surface value \(\mu_0I/2\pi R\), then falling as \(1/r\). Same shape as \(E\) for the uniform sphere in D3, but with \(1/r\) outside.</p>`,
String.raw`<p><b>(b) Solenoid.</b> Inside a long solenoid \(\vec B\) is along the axis and uniform; outside it is nearly zero (the fields of the two sides of each turn cancel far from the coil). Take a rectangle with one side of length \(\ell\) inside, parallel to the axis, and one outside. Only the inside side contributes: \(B\ell=\mu_0(n\ell)I\), so \(B=\mu_0nI\), the same everywhere inside, not only on the axis.</p>`,
String.raw`<p><b>(c) Toroid.</b> By symmetry \(\vec B\) circles the toroid's centre. A circle of radius \(r\) inside the windings is threaded by all \(N\) turns, each carrying \(I\) the same way: \(B\,2\pi r=\mu_0NI\Rightarrow B=\dfrac{\mu_0NI}{2\pi r}\). A circle outside the toroid (or in its central hole) encloses equal currents in both directions, or none: \(I_{\text{encl}}=0\) and \(B=0\).</p>`],
ans:String.raw`(a) \(\mu_0Ir/2\pi R^2\) inside, \(\mu_0I/2\pi r\) outside; (b) \(B=\mu_0nI\); (c) \(\mu_0NI/2\pi r\) inside, 0 outside`,
hint:String.raw`For each loop say why \(\vec B\) is parallel to it and of constant size, or zero, on each part.`},

{ref:"Derivation 18",title:"Force between parallel wires, and the ampere",size:"Derivation",
q:String.raw`<p>Two long parallel wires a distance \(d\) apart carry currents \(I_1\) and \(I_2\).</p><ol class="parts"><li>Derive the force per unit length on each wire.</li><li>Show with the right-hand rule that parallel currents attract and antiparallel currents repel.</li><li>Explain how this was used to define the ampere, and find the force per length for \(1\,\text{A}\) in each wire, \(1\,\text{m}\) apart.</li></ol>`,
steps:[String.raw`<p><b>(a) Field of one, force on the other.</b> Wire 1 makes \(B_1=\dfrac{\mu_0I_1}{2\pi d}\) at wire 2 (from D15 or D17), perpendicular to wire 2. A length \(L\) of wire 2 feels \(F=I_2LB_1\):
\[\frac FL=\frac{\mu_0I_1I_2}{2\pi d}\]
Wire 1 feels the same size of force from wire 2: Newton's third law holds.</p>`,
String.raw`<p><b>(b) Direction.</b> Put both currents along \(+z\), wire 1 at the origin, wire 2 at \(x=d\). At wire 2, \(\vec B_1\) points along \(+y\) (thumb along \(+z\), fingers curl from \(+x\) toward \(+y\)). \(\vec F=I_2\vec L\times\vec B_1\) with \(\hat k\times\hat\jmath=-\hat\imath\): toward wire 1, attraction. Reverse \(I_2\) and the force reverses: repulsion.</p>`,
String.raw`<p><b>(c) The ampere.</b> With \(I_1=I_2=1\,\text{A}\), \(d=1\,\text{m}\) and \(\mu_0=4\pi\times10^{-7}\,\text{T}\cdot\text{m/A}\):
\[\frac FL=\frac{4\pi\times10^{-7}}{2\pi}=2\times10^{-7}\,\text{N/m}\]
For decades the ampere was defined as the current giving exactly this force. Since 2019 the SI fixes the electron charge instead, and \(\mu_0\) is measured, but it is still \(4\pi\times10^{-7}\) to about one part in \(10^{10}\).</p>`],
ans:String.raw`(a) \(F/L=\mu_0I_1I_2/2\pi d\); (b) parallel attract, antiparallel repel; (c) \(2\times10^{-7}\,\text{N/m}\)`,
hint:String.raw`Use the infinite-wire field at the other wire, then \(\vec F=I\vec L\times\vec B\).`},

{ref:"Derivation 19",title:"State and explain: Coulomb, superposition, Gauss",size:"Derivation",
q:String.raw`<p>Answer in words and equations.</p><ol class="parts"><li>State Coulomb's law and the principle of superposition.</li><li>State Gauss's law and say what each symbol means.</li><li>Show that Gauss's law holds for a point charge and a sphere, and explain why it also holds for any closed surface around the charge, and gives zero for a charge outside.</li><li>Gauss's law is always true. Why can't you use it to find the field of a finite rod or a dipole?</li><li>Explain why \(\vec E=0\) inside a conductor in equilibrium and why any excess charge sits on its surface.</li></ol>`,
steps:[String.raw`<p><b>(a) Coulomb and superposition.</b> Two point charges at distance \(r\) exert \(\vec F=k\dfrac{q_1q_2}{r^2}\hat r\) on each other along the line joining them, repulsive for like signs, with \(k=1/4\pi\epsilon_0\). Superposition: the force (or field) from many charges is the vector sum of the forces from each one on its own; charges don't change each other's fields.</p>`,
String.raw`<p><b>(b) Gauss.</b> \(\displaystyle\oint\vec E\cdot d\vec A=\frac{Q_{\text{encl}}}{\epsilon_0}\). The left side is the electric flux through a closed surface, with \(d\vec A\) pointing outward; \(Q_{\text{encl}}\) is the net charge inside the surface (charges outside don't count); \(\epsilon_0\) is the permittivity of free space.</p>`,
String.raw`<p><b>(c) Point charge.</b> On a sphere of radius \(r\) around \(q\), \(E=kq/r^2\) is perpendicular to the surface and constant, so the flux is \(\dfrac{kq}{r^2}4\pi r^2=q/\epsilon_0\), independent of \(r\). Any other closed surface around \(q\) is crossed by the same field lines (the flux through each small patch equals \(kq\) times the solid angle it subtends, and the solid angles add to \(4\pi\)). A charge outside: every field line that enters leaves again, so the net flux is 0. By superposition the result holds for any set of charges.</p>`,
String.raw`<p><b>(d) Why it's not always useful.</b> Gauss gives only the total flux, an integral of \(\vec E\). To pull \(E\) out of the integral you need a surface on which \(E\) is constant and perpendicular (or parallel) to the surface, which needs spherical, cylindrical or planar symmetry. A finite rod or a dipole has no such surface, so you integrate Coulomb's law instead (D2).</p>`,
String.raw`<p><b>(e) Conductors.</b> A conductor has free charges. If \(\vec E\) were not zero inside, they would move, so in equilibrium \(\vec E=0\) everywhere in the metal. Then a Gaussian surface drawn just inside the surface has zero flux, so it encloses zero net charge: any excess charge must be on the surface.</p>`],
ans:String.raw`(a) \(F=kq_1q_2/r^2\) along the line, fields add as vectors; (b) \(\oint\vec E\cdot d\vec A=Q_{\text{encl}}/\epsilon_0\); (c) flux \(q/\epsilon_0\) through any surface around \(q\), 0 if \(q\) is outside; (d) needs symmetry to take \(E\) out of the integral; (e) free charges move until \(E=0\); Gauss inside the metal then gives zero enclosed charge`,
hint:String.raw`For "state and explain", one equation plus one sentence per symbol is what earns the points.`}
]},

"90.9":{
idea:String.raw`<p>The second half of the course has its own set of "derive" and "state and explain" questions: Faraday's law on a sliding rod, the loop equations of RL, LC and RLC circuits, Maxwell's equations and the wave they predict, the optics conditions, and Einstein's postulates. This section writes each one out the way a marker wants to see it.</p>`,
body:String.raw`<p>Exams from other sections of this course ask things like "write the energy of an RLC circuit, turn it into a differential equation and find the damped frequency", "show that power is dissipated only in the resistor", "derive the critical and Brewster angles" and "derive time dilation with a light clock". Each has a short standard route. Learn the route, and the marks follow.</p>
<h3>How a derivation is marked</h3>
<div class="note"><span class="lab">Five things a full-marks answer has</span><ol><li><b>State the law</b> (Faraday, Kirchhoff's loop rule, Snell, Einstein's postulates) as an equation, with what each symbol means.</li><li><b>Draw the figure</b>: the circuit with a chosen current direction, the loop and its normal, the rays and the angles from the normal, the two frames.</li><li><b>Set up</b>: the flux as a function of time, the loop equation, the path difference, the transformation.</li><li><b>Carry it out</b>: solve the differential equation, take the derivative, simplify.</li><li><b>Check</b>: units, a limit (\(R\to0\), \(v\ll c\), normal incidence), and the sign or direction by Lenz's law.</li></ol></div>
<h3>Checklist: chapters 29 to 32</h3>
<div class="tablewrap"><table class="t"><tr><th>Ch</th><th>Derivations to know from memory</th><th>Here</th></tr>
<tr><td>29</td><td>motional emf \(BLv\) and the force and power on a sliding rod; a \(B(t)\) that keeps the flux constant; induced \(E\) inside and outside a solenoid; displacement current</td><td>F1, F2, F10</td></tr>
<tr><td>30</td><td>\(L\) of a solenoid and a toroid; \(U=\tfrac12LI^2\) and \(u=B^2/2\mu_0\); RL growth and decay; LC oscillation; damped RLC and \(\omega'\)</td><td>F3 to F6</td></tr>
<tr><td>31</td><td>impedance and phase from phasors; the three cases \(X_L\gt X_C\), \(=\), \(\lt\); power only in \(R\); transformer ratios</td><td>F7 to F9</td></tr>
<tr><td>32</td><td>Maxwell's equations in words; the wave equation, \(c=1/\sqrt{\epsilon_0\mu_0}\) and \(E=cB\); Poynting vector, intensity and radiation pressure</td><td>F10 to F12</td></tr></table></div>
<h3>Checklist: chapters 33 to 37 and quantum</h3>
<div class="tablewrap"><table class="t"><tr><th>Ch</th><th>Derivations to know from memory</th><th>Here</th></tr>
<tr><td>33</td><td>critical angle; Brewster angle and why the reflected light is polarized</td><td>F13</td></tr>
<tr><td>35</td><td>double-slit maxima, minima and \(I=I_0\cos^2(\phi/2)\); thin-film conditions with phase shifts; Michelson fringe counting</td><td>F14, F16, F18</td></tr>
<tr><td>36</td><td>single-slit minima and intensity; grating resolving power \(Nm\)</td><td>F15, F17</td></tr>
<tr><td>37</td><td>postulates; time dilation from a light clock; muons; velocity addition from the Lorentz transformation; \(E^2=(pc)^2+(mc^2)^2\)</td><td>F19 to F21</td></tr>
<tr><td>QC</td><td>\(H^2=I\); a CNOT on \(|+\rangle|0\rangle\) makes a Bell state; showing it is entangled</td><td>F22</td></tr></table></div>
<h3>How to use this section</h3>
<p>Write each derivation on paper from a blank page before opening the steps, then compare line by line, including the sentences of reasoning. Redo the ones you missed a few days later. Do them alongside the mock finals (90.4, 90.5, 90.7): the mocks train speed with numbers, these train the "show that" questions.</p>`,
ptitle:"Derivations",
problems:[
{ref:"Derivation F1",title:"A sliding rod, and a field that cancels its emf",size:"Derivation",
q:String.raw`<p>A rod of length \(L\) and mass \(m\) slides without friction on two parallel rails joined at the left by a resistor \(R\). A uniform field \(\vec B\) points into the page. The rod is a distance \(x\) from the resistor.</p>
<figure class="figure"><svg viewBox="0 0 340 190" role="img" aria-label="Two horizontal rails joined by a resistor on the left, a vertical rod on the right moving right with velocity v, and a magnetic field into the page shown by crosses">
<line class="s" x1="40" y1="40" x2="320" y2="40"/><line class="s" x1="40" y1="150" x2="320" y2="150"/>
<polyline class="s" points="40,40 40,70 32,75 48,85 32,95 48,105 32,115 40,120 40,150"/><text x="12" y="99">R</text>
<line class="a" x1="220" y1="34" x2="220" y2="156"/><text x="226" y="132">L</text>
<line class="a" x1="226" y1="95" x2="264" y2="95"/><path class="af" d="M274,95 L263,90 L263,100 Z"/><text x="262" y="86">v</text>
<text x="90" y="72">×</text><text x="150" y="72">×</text><text x="290" y="72">×</text><text x="90" y="128">×</text><text x="150" y="128">×</text><text x="290" y="128">×</text>
<line class="m" x1="40" y1="168" x2="220" y2="168"/><text x="126" y="182">x</text></svg><figcaption>\(\vec B\) into the page; the circuit's area is \(Lx\).</figcaption></figure>
<ol class="parts"><li>The rod moves at constant speed \(v\) in a constant \(B\). Derive the emf, the current and its direction, and the force needed to keep \(v\) constant. Show the power you supply equals \(I^2R\).</li><li>The rod is given speed \(v_0\) and released. Find \(v(t)\).</li><li>Now the rod moves at constant \(v\), starting at \(x_0\) at \(t=0\). Find \(B(t)\), with \(B(0)=B_0\), so that no current ever flows.</li></ol>`,
steps:[String.raw`<p><b>State the law.</b> Faraday: \(\mathcal E=-\dfrac{d\Phi_B}{dt}\), with \(\Phi_B=\int\vec B\cdot d\vec A\). Here \(\Phi_B=BLx\) (taking the normal into the page).</p>`,
String.raw`<p><b>(a) Emf and current.</b> \(|\mathcal E|=BL\dfrac{dx}{dt}=BLv\), so \(I=\dfrac{BLv}{R}\). The inward flux grows, so the induced current makes outward field inside the loop: counterclockwise (up through the rod). The force on the rod is \(ILB=\dfrac{B^2L^2v}{R}\), and by \(\vec F=I\vec L\times\vec B\) it points left, opposing the motion (Lenz). You must push with that force, so your power is
\[Fv=\frac{B^2L^2v^2}{R}=\left(\frac{BLv}{R}\right)^2R=I^2R\]
All your work turns into heat in \(R\).</p>`,
String.raw`<p><b>(b) Released rod.</b> Only the magnetic force acts: \(m\dfrac{dv}{dt}=-\dfrac{B^2L^2}{R}v\). So
\[v(t)=v_0e^{-t/\tau},\qquad\tau=\frac{mR}{B^2L^2}\]
It coasts a total distance \(v_0\tau\), and all its kinetic energy \(\tfrac12mv_0^2\) becomes heat.</p>`,
String.raw`<p><b>(c) Constant flux means zero emf.</b> Now both \(B\) and \(x\) change, and Faraday uses the total change: \(\mathcal E=-L\left(x\dfrac{dB}{dt}+Bv\right)\). For it to vanish at all times the flux must stay at its starting value:
\[B(t)\,L(x_0+vt)=B_0Lx_0\ \Rightarrow\ B(t)=\frac{B_0x_0}{x_0+vt}\]
Check: \(x\,dB/dt=-B_0x_0v/(x_0+vt)=-Bv\), so the two terms cancel. The motional emf is exactly cancelled by the emf from the falling field.</p>`],
ans:String.raw`(a) \(\mathcal E=BLv\), \(I=BLv/R\) counterclockwise, \(F=B^2L^2v/R\), \(Fv=I^2R\); (b) \(v=v_0e^{-B^2L^2t/mR}\); (c) \(B(t)=\dfrac{B_0x_0}{x_0+vt}\)`,
hint:String.raw`Write the flux as a function of time first; every part follows from \(\mathcal E=-d\Phi_B/dt\).`},

{ref:"Derivation F2",title:"Induced E inside and outside a solenoid",size:"Derivation",
q:String.raw`<p>A long solenoid of radius \(R\) has a uniform field \(B(t)\) along its axis, growing at the rate \(dB/dt\).</p><ol class="parts"><li>Use Faraday's law to derive the induced electric field at distance \(r\) from the axis, inside and outside.</li><li>Explain why this field cannot be written as \(-\nabla V\).</li><li>For \(R=3.00\,\text{cm}\) and \(dB/dt=0.0500\,\text{T/s}\), find \(E\) at \(r=2.00\,\text{cm}\) and \(r=6.00\,\text{cm}\).</li></ol>`,
steps:[String.raw`<p><b>Law and symmetry.</b> Faraday in field form: \(\oint\vec E\cdot d\vec l=-\dfrac{d\Phi_B}{dt}\). The setup is symmetric about the axis, so \(\vec E\) circles the axis with a size that depends only on \(r\). Use a circle of radius \(r\): \(\oint\vec E\cdot d\vec l=E\,2\pi r\).</p>`,
String.raw`<p><b>(a) Inside and outside.</b> Inside, the flux through the circle is \(\pi r^2B\); outside, only the solenoid's cross-section has field, so it is \(\pi R^2B\):
\[E=\frac r2\frac{dB}{dt}\ (r\lt R),\qquad E=\frac{R^2}{2r}\frac{dB}{dt}\ (r\gt R)\]
Both give \(\tfrac R2\dfrac{dB}{dt}\) at \(r=R\). The direction opposes the change (Lenz): if \(\vec B\) points out of the page and grows, \(\vec E\) circles clockwise.</p>`,
String.raw`<p><b>(b) Not conservative.</b> The line integral of \(\vec E\) around a closed circle is not zero (it equals the emf). For a field \(-\nabla V\) every closed loop integral would be zero, so no potential exists. The field lines are closed circles with no charges at their ends.</p>`,
String.raw`<p><b>(c) Numbers.</b> \(r=2.00\,\text{cm}\): \(E=\tfrac{0.0200}{2}(0.0500)=5.00\times10^{-4}\,\text{V/m}\). \(r=6.00\,\text{cm}\): \(E=\dfrac{(0.0300)^2}{2(0.0600)}(0.0500)=3.75\times10^{-4}\,\text{V/m}\). There is an electric field outside even though \(B=0\) there.</p>`],
ans:String.raw`(a) \(E=\dfrac r2\dfrac{dB}{dt}\) inside, \(\dfrac{R^2}{2r}\dfrac{dB}{dt}\) outside, circling the axis; (b) \(\oint\vec E\cdot d\vec l\neq0\); (c) \(5.00\times10^{-4}\,\text{V/m}\) and \(3.75\times10^{-4}\,\text{V/m}\)`,
hint:String.raw`Same idea as Ampère's law for a thick wire: a circle, \(E\) constant on it, then count the flux inside.`},

{ref:"Derivation F3",title:"Self-inductance of a solenoid and a toroid",size:"Derivation",
q:String.raw`<ol class="parts"><li>Derive \(L\) for a long solenoid of \(N\) turns, length \(\ell\), cross-section \(A\).</li><li>Derive \(L\) for a toroid of \(N\) turns with a rectangular cross-section: inner radius \(a\), outer radius \(b\), height \(h\). Show it reduces to the solenoid formula when \(b-a\) is small.</li><li>Evaluate (b) for \(N=500\), \(a=5.00\,\text{cm}\), \(b=8.00\,\text{cm}\), \(h=2.00\,\text{cm}\).</li></ol>`,
steps:[String.raw`<p><b>Definition.</b> \(L=\dfrac{N\Phi_B}{I}\), where \(\Phi_B\) is the flux through one turn. Recipe: assume a current \(I\), find \(B\) (Ampère), find the flux per turn, multiply by \(N\), divide by \(I\).</p>`,
String.raw`<p><b>(a) Solenoid.</b> \(B=\mu_0\dfrac N\ell I\), so \(\Phi_B=BA\) and
\[L=\frac{N}{I}\cdot\frac{\mu_0NIA}{\ell}=\frac{\mu_0N^2A}{\ell}\]</p>`,
String.raw`<p><b>(b) Toroid.</b> Inside, \(B=\dfrac{\mu_0NI}{2\pi r}\) varies with \(r\), so integrate over the cross-section in strips of area \(h\,dr\):
\[\Phi_B=\int_a^b\frac{\mu_0NI}{2\pi r}h\,dr=\frac{\mu_0NIh}{2\pi}\ln\frac ba\ \Rightarrow\ L=\frac{\mu_0N^2h}{2\pi}\ln\frac ba\]
If \(b-a\ll a\), \(\ln(b/a)\approx(b-a)/a\), so \(L\approx\dfrac{\mu_0N^2(b-a)h}{2\pi a}=\dfrac{\mu_0N^2A}{\ell}\) with \(A=(b-a)h\) and \(\ell=2\pi a\): a solenoid bent into a ring.</p>`,
String.raw`<p><b>(c) Numbers.</b> \(L=\dfrac{(4\pi\times10^{-7})(500)^2(0.0200)}{2\pi}\ln1.60=4.70\times10^{-4}\,\text{H}=0.470\,\text{mH}\).</p>`],
ans:String.raw`(a) \(\mu_0N^2A/\ell\); (b) \(\dfrac{\mu_0N^2h}{2\pi}\ln\dfrac ba\to\dfrac{\mu_0N^2A}{\ell}\); (c) \(4.70\times10^{-4}\,\text{H}\)`,
hint:String.raw`\(L=N\Phi_B/I\); in the toroid \(B\) depends on \(r\), so the flux is an integral.`},

{ref:"Derivation F4",title:"Magnetic energy and u = B²/2μ₀",size:"Derivation",
q:String.raw`<ol class="parts"><li>Show that the work needed to build up a current \(I\) in an inductor \(L\) is \(\tfrac12LI^2\).</li><li>For a long solenoid, show that this is \(\dfrac{B^2}{2\mu_0}\) times the volume inside.</li><li>Check with the toroid of F3: integrate \(B^2/2\mu_0\) over its volume and compare with \(\tfrac12LI^2\).</li><li>Find the energy density of a \(1.00\,\text{T}\) field.</li></ol>`,
steps:[String.raw`<p><b>(a) Work against the back emf.</b> While the current grows, the inductor has voltage \(L\,di/dt\) opposing it, so the source delivers power \(P=Li\dfrac{di}{dt}\) into it. Then
\[U=\int_0^I Li\,di=\frac12LI^2\]
It is stored, not lost: it comes back when the current falls.</p>`,
String.raw`<p><b>(b) Solenoid.</b> With \(L=\mu_0N^2A/\ell\) and \(B=\mu_0NI/\ell\), so \(I=B\ell/\mu_0N\):
\[U=\frac12\frac{\mu_0N^2A}{\ell}\cdot\frac{B^2\ell^2}{\mu_0^2N^2}=\frac{B^2}{2\mu_0}(A\ell)\]
\(A\ell\) is the volume with field in it, so \(u=\dfrac{B^2}{2\mu_0}\), the magnetic partner of \(u=\tfrac12\epsilon_0E^2\).</p>`,
String.raw`<p><b>(c) Toroid.</b> A shell of radius \(r\) has volume \(2\pi rh\,dr\):
\[U=\int_a^b\frac{1}{2\mu_0}\left(\frac{\mu_0NI}{2\pi r}\right)^22\pi rh\,dr=\frac{\mu_0N^2I^2h}{4\pi}\ln\frac ba\]
which is \(\tfrac12LI^2\) with \(L=\dfrac{\mu_0N^2h}{2\pi}\ln\dfrac ba\). Both pictures agree.</p>`,
String.raw`<p><b>(d) Number.</b> \(u=\dfrac{(1.00)^2}{2(4\pi\times10^{-7})}=3.98\times10^5\,\text{J/m}^3\).</p>`],
ans:String.raw`(a) \(U=\tfrac12LI^2\); (b) \(u=B^2/2\mu_0\); (c) \(\dfrac{\mu_0N^2I^2h}{4\pi}\ln\dfrac ba=\tfrac12LI^2\); (d) \(3.98\times10^5\,\text{J/m}^3\)`,
hint:String.raw`Power into an inductor is \(i\) times \(L\,di/dt\).`},

{ref:"Derivation F5",title:"An RL circuit from its loop equation",size:"Derivation",
q:String.raw`<p>An ideal battery \(\mathcal E\), a resistor \(R\) and an inductor \(L\) are connected in series at \(t=0\).</p><ol class="parts"><li>Write the loop equation and solve it for \(i(t)\). What is the time constant, and how long to reach half the final current?</li><li>After a long time the battery is replaced by a wire. Find \(i(t)\).</li><li>Show that the heat produced in \(R\) during the decay equals the energy that was in the inductor.</li></ol>`,
steps:[String.raw`<p><b>(a) Loop rule.</b> Going around with the current, the inductor drop is \(L\,di/dt\): \(\mathcal E-iR-L\dfrac{di}{dt}=0\). Separate:
\[\frac{di}{\mathcal E/R-i}=\frac RL\,dt\ \Rightarrow\ i(t)=\frac{\mathcal E}{R}\left(1-e^{-t/\tau}\right),\quad\tau=\frac LR\]
using \(i(0)=0\) (an inductor's current can't jump).</p>`,
String.raw`<p><b>Half the final current.</b> \(1-e^{-t/\tau}=\tfrac12\Rightarrow t=\tau\ln2=0.693\,L/R\). At \(t=0\) all of \(\mathcal E\) is across \(L\); at long times the inductor is just a wire and \(i=\mathcal E/R\).</p>`,
String.raw`<p><b>(b) Decay.</b> Now \(-iR-L\,di/dt=0\), so \(di/i=-dt/\tau\) and \(i(t)=I_0e^{-t/\tau}\) with \(I_0=\mathcal E/R\). The inductor keeps the current going, in the same direction, while it gives up its energy.</p>`,
String.raw`<p><b>(c) Energy.</b> \[\int_0^\infty i^2R\,dt=I_0^2R\int_0^\infty e^{-2Rt/L}dt=I_0^2R\frac{L}{2R}=\frac12LI_0^2\]
Exactly the stored energy, as conservation demands.</p>`],
ans:String.raw`(a) \(i=(\mathcal E/R)(1-e^{-Rt/L})\), \(\tau=L/R\), half at \(\tau\ln2\); (b) \(i=I_0e^{-Rt/L}\); (c) \(\int i^2R\,dt=\tfrac12LI_0^2\)`,
hint:String.raw`It is the RC derivation (90.8, D11) with \(q\to i\), \(1/C\to R\), \(R\to L\).`},

{ref:"Derivation F6",title:"LC oscillation and the damped RLC circuit",size:"Derivation",
q:String.raw`<ol class="parts"><li>A charged capacitor \(C\) is connected to an inductor \(L\). Write the total energy, use its conservation to get a differential equation for \(q(t)\), and find the angular frequency.</li><li>A resistor \(R\) is added in series. Use the rate of energy loss to get the new differential equation, and show that for small \(R\) the charge oscillates with \(\omega'=\sqrt{\dfrac1{LC}-\dfrac{R^2}{4L^2}}\) inside a decaying envelope.</li><li>For what \(R\) does the oscillation disappear?</li></ol>`,
steps:[String.raw`<p><b>(a) Energy.</b> \(U=\dfrac{q^2}{2C}+\dfrac12Li^2\) with \(i=dq/dt\). With no resistance \(dU/dt=0\):
\[\frac qC\frac{dq}{dt}+Li\frac{di}{dt}=i\left(\frac qC+L\frac{d^2q}{dt^2}\right)=0\ \Rightarrow\ \frac{d^2q}{dt^2}=-\frac{1}{LC}q\]
the equation of a mass on a spring. So \(q=Q\cos(\omega t+\phi)\) with \(\omega=1/\sqrt{LC}\). Energy sloshes between \(C\) (charge) and \(L\) (current), like potential and kinetic energy.</p>`,
String.raw`<p><b>(b) Energy now leaks out.</b> \(dU/dt=-i^2R\), so \(i\left(\dfrac qC+L\ddot q\right)=-i^2R\), which gives
\[L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac qC=0\]
(the same as Kirchhoff's loop rule around the circuit).</p>`,
String.raw`<p><b>Solve.</b> Try \(q=e^{st}\): \(Ls^2+Rs+1/C=0\), so \(s=-\dfrac R{2L}\pm\sqrt{\dfrac{R^2}{4L^2}-\dfrac1{LC}}\). For small \(R\) the root is complex, \(s=-\dfrac R{2L}\pm i\omega'\), and the real solution is
\[q(t)=Qe^{-Rt/2L}\cos(\omega't+\phi),\qquad\omega'=\sqrt{\frac1{LC}-\frac{R^2}{4L^2}}\]
Check: \(R\to0\) gives back \(\omega=1/\sqrt{LC}\).</p>`,
String.raw`<p><b>(c) Critical damping.</b> Oscillation stops when \(\omega'=0\): \(R^2=4L/C\), i.e. \(R=2\sqrt{L/C}\). Larger \(R\) (overdamped) gives a slow decay with no swings.</p>`],
ans:String.raw`(a) \(\ddot q=-q/LC\), \(\omega=1/\sqrt{LC}\); (b) \(L\ddot q+R\dot q+q/C=0\), \(q=Qe^{-Rt/2L}\cos(\omega't+\phi)\), \(\omega'=\sqrt{1/LC-R^2/4L^2}\); (c) \(R=2\sqrt{L/C}\)`,
hint:String.raw`Differentiate the total energy and factor out \(i\).`},

{ref:"Derivation F7",title:"The driven series RLC circuit",size:"Derivation",
q:String.raw`<p>A source \(v=V\cos(\omega t+\phi)\) drives \(R\), \(L\) and \(C\) in series, with current \(i=I\cos\omega t\).</p><ol class="parts"><li>Use a phasor diagram to derive \(V=IZ\) with \(Z=\sqrt{R^2+(X_L-X_C)^2}\) and \(\tan\phi=(X_L-X_C)/R\).</li><li>Describe the three cases \(X_L\gt X_C\), \(X_L=X_C\), \(X_L\lt X_C\): the sign of \(\phi\), what the circuit acts like, and a sketch of \(i(t)\) against \(v(t)\).</li><li>Show the current amplitude is largest at \(\omega_0=1/\sqrt{LC}\).</li></ol>`,
steps:[String.raw`<p><b>Each element's voltage.</b> The same current flows through all three. \(v_R=IR\cos\omega t\): in phase with \(i\). \(v_L=L\,di/dt=IX_L\cos(\omega t+90^\circ)\), \(X_L=\omega L\): leads \(i\) by \(90^\circ\). \(v_C=q/C=IX_C\cos(\omega t-90^\circ)\), \(X_C=1/\omega C\): lags \(i\) by \(90^\circ\).</p>`,
String.raw`<p><b>(a) Add the phasors.</b> Draw the current phasor along the horizontal. \(V_R=IR\) lies along it, \(V_L=IX_L\) points up and \(V_C=IX_C\) points down. The source phasor is their vector sum: horizontal part \(IR\), vertical part \(I(X_L-X_C)\). So
\[V=I\sqrt{R^2+(X_L-X_C)^2}=IZ,\qquad\tan\phi=\frac{X_L-X_C}{R}\]</p>`,
String.raw`<p><b>(b) Three cases.</b> \(X_L\gt X_C\) (above resonance): \(\phi\gt0\), the source voltage leads the current, the circuit is inductive; on a sketch the current curve reaches its peak a time \(\phi/\omega\) after the voltage peak. \(X_L=X_C\): \(\phi=0\), \(Z=R\), current and voltage peak together, the reactances cancel. \(X_L\lt X_C\) (below resonance): \(\phi\lt0\), the current leads the voltage, the circuit is capacitive; the current peaks first.</p>`,
String.raw`<p><b>(c) Resonance.</b> \(I=V/Z\) is largest when \(Z\) is smallest. \(R\) is fixed, so minimise \((X_L-X_C)^2\): it is zero when \(\omega L=1/\omega C\), so \(\omega_0=1/\sqrt{LC}\) and \(I_{\max}=V/R\). This is the same \(\omega\) as free LC oscillation (F6): driving at the natural frequency gives the biggest response.</p>`],
ans:String.raw`(a) \(Z=\sqrt{R^2+(X_L-X_C)^2}\), \(\tan\phi=(X_L-X_C)/R\); (b) \(\phi\gt0\) inductive, voltage leads; \(\phi=0\), \(Z=R\); \(\phi\lt0\) capacitive, current leads; (c) \(\omega_0=1/\sqrt{LC}\), \(I=V/R\)`,
hint:String.raw`ELI the ICE man: in an inductor (L) voltage E leads I; in a capacitor (C) I leads E.`},

{ref:"Derivation F8",title:"AC power: only the resistor takes energy",size:"Derivation",
q:String.raw`<p>In the series RLC circuit of F7, \(i=I\cos\omega t\).</p><ol class="parts"><li>Show that the rms value of a sinusoid is its amplitude over \(\sqrt2\).</li><li>Find the average power into \(R\), into \(L\) and into \(C\).</li><li>Show that the average power from the source is \(P_{\text{av}}=I_{\text{rms}}V_{\text{rms}}\cos\phi=I_{\text{rms}}^2R\).</li></ol>`,
steps:[String.raw`<p><b>(a) rms.</b> \(I_{\text{rms}}=\sqrt{\langle i^2\rangle}\). Over a cycle \(\langle\cos^2\omega t\rangle=\tfrac12\) (since \(\cos^2=\tfrac12(1+\cos2\omega t)\) and the second term averages to zero), so \(I_{\text{rms}}=I/\sqrt2\), and likewise \(V_{\text{rms}}=V/\sqrt2\).</p>`,
String.raw`<p><b>(b) Element by element.</b> Resistor: \(p=i^2R=I^2R\cos^2\omega t\), average \(\tfrac12I^2R=I_{\text{rms}}^2R\). Inductor: \(p=iv_L=I\cos\omega t\cdot(-IX_L\sin\omega t)=-\tfrac12I^2X_L\sin2\omega t\), average 0. Capacitor: \(p=+\tfrac12I^2X_C\sin2\omega t\), average 0. \(L\) and \(C\) store energy for a quarter cycle and give it back the next.</p>`,
String.raw`<p><b>(c) From the source.</b> \(p=vi=VI\cos(\omega t+\phi)\cos\omega t=VI\left[\cos^2\omega t\cos\phi-\cos\omega t\sin\omega t\sin\phi\right]\). The second term averages to zero, so
\[P_{\text{av}}=\tfrac12VI\cos\phi=V_{\text{rms}}I_{\text{rms}}\cos\phi\]
From the phasor triangle \(\cos\phi=R/Z\) and \(V_{\text{rms}}=I_{\text{rms}}Z\), so \(P_{\text{av}}=I_{\text{rms}}Z\cdot I_{\text{rms}}\cdot\dfrac RZ=I_{\text{rms}}^2R\): all of it ends up in the resistor, matching (b).</p>`],
ans:String.raw`(a) \(I_{\text{rms}}=I/\sqrt2\); (b) \(I_{\text{rms}}^2R\), 0, 0; (c) \(P_{\text{av}}=V_{\text{rms}}I_{\text{rms}}\cos\phi=I_{\text{rms}}^2R\) since \(\cos\phi=R/Z\)`,
hint:String.raw`\(\langle\cos^2\rangle=\tfrac12\) and \(\langle\sin\cos\rangle=0\) over a full cycle.`},

{ref:"Derivation F9",title:"Transformer ratios",size:"Derivation",
q:String.raw`<p>An ideal transformer has \(N_1\) primary turns and \(N_2\) secondary turns on a shared iron core.</p><ol class="parts"><li>Use Faraday's law to show \(V_2/V_1=N_2/N_1\).</li><li>Use energy conservation to find \(I_2/I_1\).</li><li>A resistor \(R\) is connected to the secondary. Show that the primary circuit sees a resistance \(R(N_1/N_2)^2\).</li><li>A 120 V supply feeds a \(10:1\) step-down transformer with a \(6.00\,\Omega\) load. Find \(V_2\), \(I_2\), \(I_1\) and the effective resistance.</li></ol>`,
steps:[String.raw`<p><b>(a) Same flux per turn.</b> The core guides all the flux, so each turn of either coil has the same \(\Phi_B(t)\). Faraday: \(\mathcal E_1=-N_1\dfrac{d\Phi_B}{dt}\), \(\mathcal E_2=-N_2\dfrac{d\Phi_B}{dt}\). With no winding resistance the terminal voltages equal the emfs, so \(\dfrac{V_2}{V_1}=\dfrac{N_2}{N_1}\).</p>`,
String.raw`<p><b>(b) Power in equals power out.</b> An ideal transformer loses nothing: \(V_1I_1=V_2I_2\), so \(\dfrac{I_2}{I_1}=\dfrac{V_1}{V_2}=\dfrac{N_1}{N_2}\). Stepping voltage up steps current down.</p>`,
String.raw`<p><b>(c) Reflected resistance.</b> \(I_2=V_2/R\). Then \(R_{\text{eff}}=\dfrac{V_1}{I_1}=\dfrac{V_2N_1/N_2}{I_2N_2/N_1}=R\left(\dfrac{N_1}{N_2}\right)^2\).</p>`,
String.raw`<p><b>(d) Numbers.</b> \(V_2=12.0\,\text{V}\), \(I_2=12.0/6.00=2.00\,\text{A}\), \(I_1=2.00/10=0.200\,\text{A}\), \(R_{\text{eff}}=6.00\times100=600\,\Omega\) (check: \(120/0.200=600\,\Omega\)).</p>`],
ans:String.raw`(a) \(V_2/V_1=N_2/N_1\); (b) \(I_2/I_1=N_1/N_2\); (c) \(R(N_1/N_2)^2\); (d) \(12.0\,\text{V}\), \(2.00\,\text{A}\), \(0.200\,\text{A}\), \(600\,\Omega\)`,
hint:String.raw`Both coils link the same flux; only the number of turns differs.`},

{ref:"Derivation F10",title:"State and explain Maxwell's equations",size:"Derivation",
q:String.raw`<ol class="parts"><li>Write Gauss's law for \(\vec E\), Gauss's law for \(\vec B\), Faraday's law and the Ampère-Maxwell law in integral form, and say in one sentence what each means.</li><li>Why is \(\oint\vec B\cdot d\vec A=0\) for every closed surface?</li><li>What is displacement current, and why was it needed?</li><li>A parallel-plate capacitor with circular plates of radius \(R\) is charging with current \(i_C\). Show the displacement current between the plates equals \(i_C\), and find \(B\) at distance \(r\lt R\) from the axis between the plates.</li></ol>`,
steps:[String.raw`<p><b>(a) The four equations.</b>
\[\begin{aligned}&\oint\vec E\cdot d\vec A=\frac{Q_{\text{encl}}}{\epsilon_0}\\&\oint\vec B\cdot d\vec A=0\\&\oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt}\\&\oint\vec B\cdot d\vec l=\mu_0\left(i_C+\epsilon_0\frac{d\Phi_E}{dt}\right)\end{aligned}\]
Charges are the sources of \(\vec E\). There are no magnetic charges. A changing magnetic flux makes a circulating \(\vec E\) (an emf). Currents and a changing electric flux make a circulating \(\vec B\).</p>`,
String.raw`<p><b>(b) No monopoles.</b> Every magnetic field line closes on itself (out of the north end of a magnet, back in at the south end and through the inside), so every line that enters a closed surface also leaves it. Cutting a magnet only makes two smaller dipoles; no isolated north or south pole has ever been found.</p>`,
String.raw`<p><b>(c) Displacement current.</b> \(i_D=\epsilon_0\,d\Phi_E/dt\). Without it, Ampère's law fails for a charging capacitor: a loop around the wire gives \(\mu_0i_C\) if you use a flat surface the wire pierces, but 0 if you use a bulging surface that passes between the plates, where no charge flows. Adding \(i_D\) makes both surfaces give the same answer, and it is what lets a changing \(\vec E\) create \(\vec B\), which is why light exists (F11).</p>`,
String.raw`<p><b>(d) Capacitor.</b> Between the plates \(E=q/\epsilon_0A\), so \(\Phi_E=q/\epsilon_0\) and \(i_D=\epsilon_0\dfrac{d}{dt}\dfrac{q}{\epsilon_0}=\dfrac{dq}{dt}=i_C\). For a circle of radius \(r\lt R\), only the fraction \(r^2/R^2\) of \(i_D\) passes through it:
\[B\,2\pi r=\mu_0i_C\frac{r^2}{R^2}\ \Rightarrow\ B=\frac{\mu_0i_Cr}{2\pi R^2}\]
the same form as inside a thick wire.</p>`],
ans:String.raw`(a) the four laws above; (b) magnetic field lines always close, no monopoles; (c) \(i_D=\epsilon_0\,d\Phi_E/dt\), needed so Ampère's law is consistent for a charging capacitor; (d) \(i_D=i_C\), \(B=\mu_0i_Cr/2\pi R^2\)`,
hint:String.raw`For each law: what is the source, and what does it make?`},

{ref:"Derivation F11",title:"The wave equation and c = 1/√(ε₀μ₀)",size:"Derivation",
q:String.raw`<p>In empty space a plane wave travels along \(x\), with \(\vec E=E_y(x,t)\hat\jmath\) and \(\vec B=B_z(x,t)\hat k\).</p><ol class="parts"><li>Apply Faraday's law to a thin rectangle in the \(xy\)-plane and the Ampère-Maxwell law to a thin rectangle in the \(xz\)-plane to get two first-order equations.</li><li>Combine them into a wave equation and read off the speed.</li><li>For \(E_y=E_{\max}\cos(kx-\omega t)\), show \(E_{\max}=cB_{\max}\). Evaluate \(c\).</li></ol>`,
steps:[String.raw`<p><b>(a) Faraday on a rectangle in the \(xy\)-plane</b> (width \(\Delta x\), height \(a\), normal \(+z\)). Only the two vertical sides contribute: \(\oint\vec E\cdot d\vec l=[E_y(x+\Delta x)-E_y(x)]a\). The flux is \(B_za\Delta x\). Faraday gives \(\dfrac{\partial E_y}{\partial x}\Delta x\,a=-\dfrac{\partial B_z}{\partial t}a\Delta x\):
\[\frac{\partial E_y}{\partial x}=-\frac{\partial B_z}{\partial t}\]</p>`,
String.raw`<p><b>Ampère-Maxwell on a rectangle in the \(xz\)-plane</b> (normal \(+y\), no conduction current). Going around it, \(\oint\vec B\cdot d\vec l=-[B_z(x+\Delta x)-B_z(x)]a\), and the electric flux is \(E_ya\Delta x\):
\[-\frac{\partial B_z}{\partial x}=\epsilon_0\mu_0\frac{\partial E_y}{\partial t}\]</p>`,
String.raw`<p><b>(b) Combine.</b> Differentiate the first with respect to \(x\) and the second with respect to \(t\), and eliminate \(B_z\):
\[\frac{\partial^2E_y}{\partial x^2}=\epsilon_0\mu_0\frac{\partial^2E_y}{\partial t^2}\]
This is the wave equation \(\partial_x^2y=\dfrac1{v^2}\partial_t^2y\), so the wave speed is \(v=\dfrac1{\sqrt{\epsilon_0\mu_0}}\).</p>`,
String.raw`<p><b>(c) Amplitudes.</b> Put \(E_y=E_{\max}\cos(kx-\omega t)\), \(B_z=B_{\max}\cos(kx-\omega t)\) into the Faraday equation: \(-kE_{\max}\sin=-\omega B_{\max}\sin\), so \(E_{\max}=\dfrac\omega kB_{\max}=cB_{\max}\). Numerically
\[c=\frac1{\sqrt{(8.85\times10^{-12})(4\pi\times10^{-7})}}=3.00\times10^8\,\text{m/s}\]
the measured speed of light: this is how Maxwell concluded that light is an electromagnetic wave.</p>`],
ans:String.raw`(a) \(\partial_xE_y=-\partial_tB_z\), \(-\partial_xB_z=\epsilon_0\mu_0\partial_tE_y\); (b) \(\partial_x^2E_y=\epsilon_0\mu_0\partial_t^2E_y\), \(v=1/\sqrt{\epsilon_0\mu_0}\); (c) \(E=cB\), \(c=3.00\times10^8\,\text{m/s}\)`,
hint:String.raw`On each thin rectangle only the two short sides perpendicular to \(x\) contribute to the line integral.`},

{ref:"Derivation F12",title:"Poynting vector, intensity and radiation pressure",size:"Derivation",
q:String.raw`<p>A sinusoidal plane wave has amplitudes \(E_{\max}\) and \(B_{\max}=E_{\max}/c\).</p><ol class="parts"><li>Show the electric and magnetic energy densities are equal, and the total is \(u=\epsilon_0E^2\).</li><li>By counting the energy that crosses an area in time \(dt\), show the energy flow per area is \(S=EB/\mu_0\), and the intensity is \(I=\tfrac12\epsilon_0cE_{\max}^2\).</li><li>Using momentum \(=\) energy\(/c\), show the radiation pressure is \(I/c\) on an absorber and \(2I/c\) on a mirror.</li><li>For sunlight of \(1.40\,\text{kW/m}^2\), find \(E_{\max}\), \(B_{\max}\) and the pressure on a black surface.</li></ol>`,
steps:[String.raw`<p><b>(a) Equal halves.</b> \(u_B=\dfrac{B^2}{2\mu_0}=\dfrac{E^2}{2\mu_0c^2}=\dfrac12\epsilon_0E^2=u_E\) because \(c^2=1/\epsilon_0\mu_0\). So \(u=\epsilon_0E^2\).</p>`,
String.raw`<p><b>(b) Energy flow.</b> In time \(dt\) the wave moves \(c\,dt\), so the energy crossing area \(A\) is the energy in a box of volume \(Ac\,dt\): \(dU=\epsilon_0E^2Ac\,dt\). Per area per time:
\[S=\epsilon_0cE^2=\epsilon_0cE\,(cB)=\frac{EB}{\mu_0}\]
In vector form \(\vec S=\dfrac1{\mu_0}\vec E\times\vec B\), along the direction of travel. Averaging \(\cos^2\) over time gives \(\tfrac12\): \(I=\tfrac12\epsilon_0cE_{\max}^2=\dfrac{E_{\max}B_{\max}}{2\mu_0}\).</p>`,
String.raw`<p><b>(c) Pressure.</b> The wave carries momentum \(dp=dU/c\). An absorber takes it all: force per area \(=\dfrac{1}{A}\dfrac{dp}{dt}=\dfrac{I}{c}\). A mirror reverses it, so the change is twice as large: \(2I/c\).</p>`,
String.raw`<p><b>(d) Numbers.</b> \(E_{\max}=\sqrt{\dfrac{2I}{\epsilon_0c}}=\sqrt{\dfrac{2(1400)}{(8.85\times10^{-12})(3.00\times10^8)}}=1.03\times10^3\,\text{V/m}\), \(B_{\max}=E_{\max}/c=3.42\,\mu\text{T}\), \(p=I/c=4.67\times10^{-6}\,\text{Pa}\).</p>`],
ans:String.raw`(a) \(u_E=u_B\), \(u=\epsilon_0E^2\); (b) \(S=EB/\mu_0\), \(I=\tfrac12\epsilon_0cE_{\max}^2\); (c) \(I/c\) and \(2I/c\); (d) \(1.03\times10^3\,\text{V/m}\), \(3.42\,\mu\text{T}\), \(4.67\times10^{-6}\,\text{Pa}\)`,
hint:String.raw`All the energy within \(c\,dt\) of the surface gets through it in \(dt\).`},

{ref:"Derivation F13",title:"Critical angle and Brewster angle",size:"Derivation",
q:String.raw`<ol class="parts"><li>Light goes from a medium \(n_a\) into a medium \(n_b\lt n_a\). Use Snell's law to derive the critical angle for total internal reflection.</li><li>At Brewster's angle the reflected and refracted rays are perpendicular. Derive \(\tan\theta_p=n_b/n_a\), and explain why the reflected light is then completely polarized.</li><li>For glass with \(n=1.52\) and air, find the critical angle, and Brewster's angle from air into glass and from glass into air.</li></ol>`,
steps:[String.raw`<p><b>(a) Snell's law.</b> \(n_a\sin\theta_a=n_b\sin\theta_b\), angles from the normal. Since \(n_b\lt n_a\), the refracted ray bends away from the normal, \(\theta_b\gt\theta_a\). It reaches \(90^\circ\) (grazing) when \(n_a\sin\theta_{\text{crit}}=n_b\):
\[\sin\theta_{\text{crit}}=\frac{n_b}{n_a}\]
For larger angles Snell would need \(\sin\theta_b\gt1\): no refracted ray, all the light reflects.</p>`,
String.raw`<p><b>(b) Brewster.</b> Perpendicular rays mean \(\theta_p+\theta_b=90^\circ\), so \(\sin\theta_b=\cos\theta_p\). Snell becomes \(n_a\sin\theta_p=n_b\cos\theta_p\):
\[\tan\theta_p=\frac{n_b}{n_a}\]
Why polarized: the refracted wave drives the electrons in medium \(b\), and they re-radiate the reflected wave. For the polarization in the plane of incidence the electrons oscillate along a line that points along the reflected ray, and an oscillating dipole sends no light along its own axis. So only the polarization perpendicular to the plane of incidence is reflected.</p>`,
String.raw`<p><b>(c) Numbers.</b> \(\theta_{\text{crit}}=\arcsin(1/1.52)=41.1^\circ\). Air into glass: \(\theta_p=\arctan1.52=56.7^\circ\). Glass into air: \(\theta_p=\arctan(1/1.52)=33.3^\circ\), and \(56.7^\circ+33.3^\circ=90^\circ\). Note that \(\theta_p\) exists in both directions, while TIR needs \(n_a\gt n_b\).</p>`],
ans:String.raw`(a) \(\sin\theta_{\text{crit}}=n_b/n_a\); (b) \(\tan\theta_p=n_b/n_a\); the in-plane polarization's dipoles point along the reflected ray and can't radiate there; (c) \(41.1^\circ\), \(56.7^\circ\), \(33.3^\circ\)`,
hint:String.raw`For Brewster, replace \(\sin\theta_b\) by \(\cos\theta_p\).`},

{ref:"Derivation F14",title:"Double slit: positions and intensity",size:"Derivation",
q:String.raw`<p>Two narrow slits a distance \(d\) apart are lit by monochromatic light of wavelength \(\lambda\). A screen is a distance \(R\gg d\) away.</p><ol class="parts"><li>Derive the conditions for bright and dark fringes, and the fringe positions on the screen for small angles.</li><li>Each slit alone gives a field amplitude \(E_0\) at the screen. Use phasors to show \(I=I_0\cos^2(\phi/2)\) with \(\phi=\dfrac{2\pi d\sin\theta}{\lambda}\).</li></ol>`,
steps:[String.raw`<p><b>Path difference.</b> For a far screen the two rays are nearly parallel, and the one from the lower slit travels farther by \(d\sin\theta\) (draw the perpendicular from the upper slit to the lower ray).</p>`,
String.raw`<p><b>(a) Conditions.</b> Bright when the waves arrive in step: \(d\sin\theta=m\lambda\). Dark when they arrive half a cycle apart: \(d\sin\theta=(m+\tfrac12)\lambda\), \(m=0,\pm1,\pm2,\dots\). For small angles \(\sin\theta\approx\tan\theta=y/R\), so bright fringes sit at \(y_m=\dfrac{m\lambda R}{d}\), equally spaced by \(\lambda R/d\).</p>`,
String.raw`<p><b>(b) Phasors.</b> The path difference is a phase difference \(\phi=2\pi\dfrac{d\sin\theta}{\lambda}\). Add two phasors of length \(E_0\) at angle \(\phi\): they form an isosceles triangle, and the resultant is
\[E_P=2E_0\left|\cos\frac\phi2\right|\]
(or: \(E_0\cos\omega t+E_0\cos(\omega t+\phi)=2E_0\cos\tfrac\phi2\cos(\omega t+\tfrac\phi2)\)).</p>`,
String.raw`<p><b>Intensity.</b> \(I\propto E_P^2\), so \(I=I_0\cos^2\dfrac\phi2\) with \(I_0=4\times\) one slit's intensity at the bright centres. Its maxima at \(\phi=2\pi m\) and zeros at \(\phi=(2m+1)\pi\) agree with (a). The average over the pattern is \(I_0/2\), twice one slit's: interference moves energy around, it doesn't create it.</p>`],
ans:String.raw`(a) bright \(d\sin\theta=m\lambda\), dark \(d\sin\theta=(m+\tfrac12)\lambda\), \(y_m=m\lambda R/d\); (b) \(I=I_0\cos^2(\phi/2)\), \(\phi=2\pi d\sin\theta/\lambda\)`,
hint:String.raw`Turn the path difference into a phase: \(2\pi\) per wavelength.`},

{ref:"Derivation F15",title:"Single slit: minima and intensity",size:"Derivation",
q:String.raw`<p>A slit of width \(a\) is lit by light of wavelength \(\lambda\).</p><ol class="parts"><li>By dividing the slit into two halves (then four, six...), derive the positions of the dark fringes.</li><li>Treat the slit as many tiny sources and add their phasors along an arc to show \(I=I_0\left[\dfrac{\sin(\beta/2)}{\beta/2}\right]^2\) with \(\beta=\dfrac{2\pi a\sin\theta}{\lambda}\).</li><li>Estimate the intensity of the first side maximum.</li><li>Write the intensity for two slits of width \(a\) and spacing \(d\).</li></ol>`,
steps:[String.raw`<p><b>(a) Pairing.</b> Split the slit into a top half and a bottom half. A source in the top half and the one a distance \(a/2\) below it differ in path by \(\tfrac a2\sin\theta\). If that is \(\lambda/2\) every pair cancels, so the first dark fringe is at \(a\sin\theta=\lambda\). Splitting into 4, 6, ... strips the same way gives
\[a\sin\theta=m\lambda,\quad m=\pm1,\pm2,\dots\]
(not \(m=0\): the centre is bright.)</p>`,
String.raw`<p><b>(b) Phasor arc.</b> Cut the slit into many strips. Their tiny phasors have total length \(E_0\) (the amplitude at \(\theta=0\), where they all line up). Across the whole slit the phase changes by \(\beta=2\pi a\sin\theta/\lambda\), so the phasors bend into an arc of a circle with total turning angle \(\beta\). Arc length \(E_0=\rho\beta\) gives the radius \(\rho=E_0/\beta\), and the chord is
\[E_P=2\rho\sin\frac\beta2=E_0\frac{\sin(\beta/2)}{\beta/2}\ \Rightarrow\ I=I_0\left[\frac{\sin(\beta/2)}{\beta/2}\right]^2\]
Zeros where \(\beta/2=m\pi\) (\(m\neq0\)), i.e. \(a\sin\theta=m\lambda\): the arc closes into whole circles.</p>`,
String.raw`<p><b>(c) First side maximum.</b> Roughly halfway between the first two zeros, \(\beta/2\approx3\pi/2\): \(I\approx I_0\left(\dfrac{2}{3\pi}\right)^2=0.0450I_0\). (The exact maximum, at \(\beta/2=4.49\), is \(0.0472I_0\).) The central maximum holds most of the light.</p>`,
String.raw`<p><b>(d) Two wide slits.</b> Multiply the two patterns: \(I=I_0\cos^2\dfrac\phi2\left[\dfrac{\sin(\beta/2)}{\beta/2}\right]^2\) with \(\phi=2\pi d\sin\theta/\lambda\). A double-slit maximum that lands on a single-slit zero is missing; that happens for orders \(m\) that are multiples of \(d/a\).</p>`],
ans:String.raw`(a) \(a\sin\theta=m\lambda\), \(m\neq0\); (b) \(I=I_0[\sin(\beta/2)/(\beta/2)]^2\), \(\beta=2\pi a\sin\theta/\lambda\); (c) about \(0.045I_0\) (exactly \(0.047I_0\)); (d) \(I=I_0\cos^2(\phi/2)[\sin(\beta/2)/(\beta/2)]^2\)`,
hint:String.raw`The phasors form an arc of fixed length \(E_0\); the angle it turns through is \(\beta\).`},

{ref:"Derivation F16",title:"Thin-film conditions",size:"Derivation",
q:String.raw`<p>Light of vacuum wavelength \(\lambda\) hits a film of thickness \(t\) and index \(n\) at near-normal incidence.</p><ol class="parts"><li>State the rule for the phase shift on reflection, and derive the conditions for bright and dark reflection from a film in air.</li><li>Derive the condition for a film between air and glass with \(1\lt n\lt n_{\text{glass}}\), and the thinnest anti-reflection coating.</li><li>A soap film (\(n=1.33\), \(t=300\,\text{nm}\)) in air: which visible wavelength reflects strongly? A magnesium fluoride coating (\(n=1.38\)) on glass: thinnest thickness for no reflection at \(550\,\text{nm}\)?</li></ol>`,
steps:[String.raw`<p><b>Two ingredients.</b> The wave reflected from the bottom surface travels an extra \(2t\) in the film, where the wavelength is \(\lambda/n\): that is \(2t/(\lambda/n)=2nt/\lambda\) wavelengths. And a reflection off a medium of higher index adds half a cycle; off a lower index adds nothing.</p>`,
String.raw`<p><b>(a) Film in air.</b> The top reflection (air to film, higher \(n\)) gets the half cycle, the bottom one (film to air) doesn't. So the half cycle is a built-in mismatch:
\[\text{bright: }2nt=(m+\tfrac12)\lambda,\qquad\text{dark: }2nt=m\lambda\]
A very thin film (\(t\to0\)) is dark in reflection, as soap films are just before they pop.</p>`,
String.raw`<p><b>(b) Coating on glass.</b> Both reflections are off higher indices, so both get a half cycle and they cancel. Then
\[\text{dark: }2nt=(m+\tfrac12)\lambda,\qquad\text{thinnest: }t=\frac{\lambda}{4n}\]
the quarter-wave coating.</p>`,
String.raw`<p><b>(c) Numbers.</b> Soap: \(\lambda=\dfrac{2nt}{m+1/2}=\dfrac{798\,\text{nm}}{m+1/2}\) gives \(1596\), \(532\), \(319\,\text{nm}\): only \(532\,\text{nm}\) (green) is visible. Coating: \(t=\dfrac{550}{4(1.38)}=99.6\,\text{nm}\).</p>`],
ans:String.raw`(a) in air: bright \(2nt=(m+\tfrac12)\lambda\), dark \(2nt=m\lambda\); (b) on glass: dark \(2nt=(m+\tfrac12)\lambda\), \(t_{\min}=\lambda/4n\); (c) \(532\,\text{nm}\); \(99.6\,\text{nm}\)`,
hint:String.raw`Count the half-cycle shifts first: zero or two of them means no mismatch; one means a built-in half cycle.`},

{ref:"Derivation F17",title:"Grating resolving power",size:"Derivation",
q:String.raw`<p>A grating has \(N\) slits with spacing \(d\).</p><ol class="parts"><li>Show that next to the principal maximum of order \(m\) the first zero is at \(d\sin\theta=(m+\tfrac1N)\lambda\).</li><li>Use Rayleigh's criterion to show that the smallest resolvable wavelength difference satisfies \(R=\lambda/\Delta\lambda=Nm\).</li><li>How many lines must be lit to resolve the sodium doublet (\(589.00\) and \(589.59\,\text{nm}\)) in first order? In second order?</li></ol>`,
steps:[String.raw`<p><b>(a) Phasors of \(N\) slits.</b> Neighbouring slits differ in phase by \(\phi=2\pi d\sin\theta/\lambda\). At a principal maximum \(\phi=2\pi m\) and all \(N\) phasors line up. The resultant first drops to zero when the \(N\) phasors close into a polygon, i.e. when \(N\) times the extra phase is a full turn: \(\phi=2\pi m+\dfrac{2\pi}N\). That gives \(d\sin\theta=\left(m+\dfrac1N\right)\lambda\). So the peaks get narrower as \(N\) grows.</p>`,
String.raw`<p><b>(b) Rayleigh.</b> Two wavelengths are just resolved when the order-\(m\) maximum of \(\lambda+\Delta\lambda\) falls on the first zero next to the order-\(m\) maximum of \(\lambda\):
\[m(\lambda+\Delta\lambda)=\left(m+\frac1N\right)\lambda\ \Rightarrow\ \Delta\lambda=\frac{\lambda}{Nm}\]
so \(R=\dfrac{\lambda}{\Delta\lambda}=Nm\). It depends on the number of lit lines and the order, not on \(d\).</p>`,
String.raw`<p><b>(c) Sodium.</b> \(R=\dfrac{589.3}{0.59}=999\), so first order needs \(N\ge999\) lines (about a thousand), second order about 500.</p>`],
ans:String.raw`(a) \(d\sin\theta=(m+1/N)\lambda\); (b) \(R=\lambda/\Delta\lambda=Nm\); (c) about \(1.00\times10^3\) lines in first order, 500 in second`,
hint:String.raw`The first zero beside a maximum is where the \(N\) phasors just close into a loop.`},

{ref:"Derivation F18",title:"Michelson interferometer: the index of air",size:"Derivation",
q:String.raw`<p>One arm of a Michelson interferometer contains a cell of length \(L\), first evacuated. Air is let in slowly while you count fringes passing a mark, using light of vacuum wavelength \(\lambda\).</p><ol class="parts"><li>Show that the number of fringes is \(N=\dfrac{2L(n-1)}{\lambda}\).</li><li>With \(L=4.00\,\text{cm}\), \(\lambda=633\,\text{nm}\), you count 37 fringes. Find \(n\) for air.</li><li>Why does moving a mirror by \(\lambda/2\) also shift one fringe?</li></ol>`,
steps:[String.raw`<p><b>(a) Count wavelengths in the cell.</b> The light crosses the cell twice, a path \(2L\). Empty, that path holds \(2L/\lambda\) wavelengths. With air the wavelength is \(\lambda/n\), so it holds \(2Ln/\lambda\). Each extra wavelength in one arm shifts the pattern by one fringe:
\[N=\frac{2Ln}{\lambda}-\frac{2L}{\lambda}=\frac{2L(n-1)}{\lambda}\]</p>`,
String.raw`<p><b>(b) Numbers.</b> \[n-1=\frac{N\lambda}{2L}=\frac{37(633\times10^{-9})}{2(0.0400)}=2.93\times10^{-4}\]
so \(n=1.000293\). Air's index differs from 1 only in the fourth decimal place, and fringe counting measures it easily.</p>`,
String.raw`<p><b>(c) Mirror.</b> Moving a mirror by \(\Delta\) changes that arm's path by \(2\Delta\) (there and back). One fringe is one wavelength of path, so \(\Delta=\lambda/2\) per fringe: \(N=2\Delta/\lambda\), the same counting as (a).</p>`],
ans:String.raw`(a) \(N=2L(n-1)/\lambda\); (b) \(n-1=2.93\times10^{-4}\), \(n=1.000293\); (c) the path changes by \(2\Delta\), one wavelength per fringe`,
hint:String.raw`The light goes through the cell twice.`},

{ref:"Derivation F19",title:"Time dilation from a light clock, and muons",size:"Derivation",
q:String.raw`<ol class="parts"><li>State Einstein's two postulates.</li><li>A light clock is a pulse bouncing between two mirrors a distance \(d\) apart. In the clock's rest frame one tick takes \(\Delta t_0\). Derive the tick time \(\Delta t\) in a frame where the clock moves at speed \(v\) parallel to the mirrors.</li><li>Muons (rest-frame mean lifetime \(2.20\,\mu\text{s}\)) are made \(10.0\,\text{km}\) up and fall at \(0.995c\). What fraction reaches the ground? What would it be without time dilation? Explain the same result in the muon's frame.</li></ol>
<figure class="figure"><svg viewBox="0 0 280 190" role="img" aria-label="A light clock moving to the right: the light pulse follows a zigzag between two horizontal mirrors"><line class="s" x1="40" y1="30" x2="80" y2="30"/><line class="s" x1="40" y1="150" x2="80" y2="150"/><line class="s" x1="120" y1="30" x2="160" y2="30"/><line class="s" x1="120" y1="150" x2="160" y2="150"/><line class="s" x1="200" y1="30" x2="240" y2="30"/><line class="s" x1="200" y1="150" x2="240" y2="150"/><polyline class="a" points="60,150 140,30 220,150"/><line class="m" x1="30" y1="30" x2="30" y2="150"/><text x="16" y="94">d</text><line class="m" x1="60" y1="166" x2="140" y2="166"/><text x="80" y="182">vΔt/2</text><text x="104" y="84">cΔt/2</text></svg><figcaption>Seen from the frame where the clock moves, the pulse runs along the diagonals.</figcaption></figure>`,
steps:[String.raw`<p><b>(a) Postulates.</b> 1. The laws of physics are the same in every inertial frame. 2. The speed of light in vacuum is the same, \(c\), in every inertial frame, whatever the motion of the source.</p>`,
String.raw`<p><b>(b) Rest frame.</b> The pulse goes up and down: \(\Delta t_0=2d/c\). <b>Moving frame.</b> During half a tick the clock moves \(v\Delta t/2\) sideways, so the pulse runs along a diagonal of length \(c\Delta t/2\) (same \(c\), by postulate 2). The mirror separation is unchanged, since it is perpendicular to the motion. Pythagoras:
\[\left(\frac{c\Delta t}{2}\right)^2=d^2+\left(\frac{v\Delta t}{2}\right)^2\ \Rightarrow\ \Delta t=\frac{2d/c}{\sqrt{1-v^2/c^2}}=\gamma\Delta t_0\]
By postulate 1, every clock in the moving frame (atoms, muons, heartbeats) must run slow the same way.</p>`,
String.raw`<p><b>(c) Earth frame.</b> \(\gamma=1/\sqrt{1-0.995^2}=10.0\), so the lifetime is \(\gamma\tau_0=22.0\,\mu\text{s}\). The trip takes \(t=\dfrac{1.00\times10^4}{0.995(3.00\times10^8)}=33.5\,\mu\text{s}\). Fraction surviving: \(e^{-t/\gamma\tau_0}=e^{-1.52}=0.218\). Without dilation: \(e^{-33.5/2.20}=e^{-15.2}=2.4\times10^{-7}\), essentially none. Detectors do see about a fifth, which confirms time dilation.</p>`,
String.raw`<p><b>Muon frame.</b> The muon's clock runs normally, but the \(10.0\,\text{km}\) of atmosphere rushing past is length-contracted to \(10.0/\gamma=0.999\,\text{km}\), which takes \(0.999\times10^3/(0.995c)=3.35\,\mu\text{s}=1.52\tau_0\). Same exponent, same fraction: the two frames agree on what the detector counts.</p>`],
ans:String.raw`(a) same laws in all inertial frames; same \(c\); (b) \(\Delta t=\gamma\Delta t_0\); (c) \(\gamma=10.0\), fraction \(e^{-1.52}=0.218\) versus \(2.4\times10^{-7}\) without dilation; in the muon frame the height is \(0.999\,\text{km}\)`,
hint:String.raw`The distance between the mirrors is perpendicular to the motion, so both frames agree on it.`},

{ref:"Derivation F20",title:"Velocity addition from the Lorentz transformation",size:"Derivation",
q:String.raw`<p>Frame S′ moves at speed \(u\) along \(+x\) relative to S.</p><ol class="parts"><li>Write the Lorentz transformation for \(x'\) and \(t'\).</li><li>Derive the velocity \(v_x'\) of an object in S′ in terms of its velocity \(v_x\) in S, and the inverse.</li><li>Show that something moving at \(c\) in one frame moves at \(c\) in the other.</li><li>A ship moves at \(0.600c\) relative to Earth and fires a probe forward at \(0.800c\) relative to the ship. Find the probe's speed relative to Earth.</li></ol>`,
steps:[String.raw`<p><b>(a) The transformation.</b> With \(\gamma=1/\sqrt{1-u^2/c^2}\):
\[x'=\gamma(x-ut),\qquad t'=\gamma\left(t-\frac{ux}{c^2}\right)\]
and \(y'=y\), \(z'=z\). For \(u\ll c\) this becomes the Galilean \(x'=x-ut\), \(t'=t\).</p>`,
String.raw`<p><b>(b) Take differentials and divide.</b> \(dx'=\gamma(dx-u\,dt)\), \(dt'=\gamma\left(dt-\dfrac{u\,dx}{c^2}\right)\). Divide top and bottom by \(dt\):
\[v_x'=\frac{dx'}{dt'}=\frac{v_x-u}{1-uv_x/c^2}\]
Solving for \(v_x\) (or swapping \(u\to-u\)): \(v_x=\dfrac{v_x'+u}{1+uv_x'/c^2}\).</p>`,
String.raw`<p><b>(c) Light stays at \(c\).</b> With \(v_x'=c\): \(v_x=\dfrac{c+u}{1+u/c}=\dfrac{c+u}{(c+u)/c}=c\), as postulate 2 demands.</p>`,
String.raw`<p><b>(d) Probe.</b> \(v=\dfrac{0.800c+0.600c}{1+(0.600)(0.800)}=\dfrac{1.400c}{1.480}=0.946c\), not \(1.40c\).</p>`],
ans:String.raw`(a) \(x'=\gamma(x-ut)\), \(t'=\gamma(t-ux/c^2)\); (b) \(v_x'=\dfrac{v_x-u}{1-uv_x/c^2}\), \(v_x=\dfrac{v_x'+u}{1+uv_x'/c^2}\); (c) \(v_x=c\); (d) \(0.946c\)`,
hint:String.raw`Differentiate both transformation equations, then form \(dx'/dt'\).`},

{ref:"Derivation F21",title:"E² = (pc)² + (mc²)²",size:"Derivation",
q:String.raw`<p>A particle of mass \(m\) has \(E=\gamma mc^2\) and \(\vec p=\gamma m\vec v\).</p><ol class="parts"><li>Show that \(E^2=(pc)^2+(mc^2)^2\).</li><li>Show that for \(v\ll c\) the kinetic energy \(K=E-mc^2\) becomes \(p^2/2m\), and that a massless particle has \(E=pc\).</li><li>An electron (\(mc^2=0.511\,\text{MeV}\)) has \(K=1.00\,\text{MeV}\). Find \(E\), \(pc\) and \(v/c\).</li></ol>`,
steps:[String.raw`<p><b>(a) Eliminate \(v\).</b>
\[E^2-(pc)^2=\gamma^2m^2c^4-\gamma^2m^2v^2c^2=\gamma^2m^2c^4\left(1-\frac{v^2}{c^2}\right)=m^2c^4\]
since \(\gamma^2(1-v^2/c^2)=1\). So \(E^2=(pc)^2+(mc^2)^2\), the same in every frame: \(mc^2\) is the energy in the rest frame.</p>`,
String.raw`<p><b>(b) Limits.</b> For \(pc\ll mc^2\): \(E=mc^2\sqrt{1+(p/mc)^2}\approx mc^2\left(1+\dfrac{p^2}{2m^2c^2}\right)\), so \(K\approx\dfrac{p^2}{2m}=\tfrac12mv^2\), the Newtonian result. For \(m=0\): \(E=pc\), as for photons. Also \(v/c=pc/E\) from the two definitions.</p>`,
String.raw`<p><b>(c) Electron.</b> \(E=K+mc^2=1.511\,\text{MeV}\). \(pc=\sqrt{1.511^2-0.511^2}=1.42\,\text{MeV}\). \(v/c=pc/E=0.941\).</p>`],
ans:String.raw`(a) \(E^2-(pc)^2=\gamma^2m^2c^4(1-v^2/c^2)=(mc^2)^2\); (b) \(K\approx p^2/2m\); \(E=pc\); (c) \(E=1.51\,\text{MeV}\), \(pc=1.42\,\text{MeV}\), \(v=0.941c\)`,
hint:String.raw`Write \(E^2-(pc)^2\) and factor out \(\gamma^2m^2c^4\).`},

{ref:"Derivation F22",title:"Hadamard twice, and making a Bell state",size:"Derivation",
q:String.raw`<p>\(H=\dfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\), and CNOT flips the second (target) qubit when the first (control) is \(|1\rangle\).</p><ol class="parts"><li>Show that \(H^2=I\), and explain what this means for \(H|0\rangle=|+\rangle\).</li><li>Find \(\text{CNOT}\,|+\rangle|0\rangle\).</li><li>Show that the result cannot be written as a product of two one-qubit states, and describe what measuring both qubits gives.</li></ol>`,
steps:[String.raw`<p><b>(a) Multiply.</b>
\[H^2=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}=I\]
So \(H\) is its own inverse: \(H|+\rangle=H(H|0\rangle)=|0\rangle\). Applying \(H\) again undoes the superposition; the two paths to \(|1\rangle\) interfere destructively.</p>`,
String.raw`<p><b>(b) Apply CNOT term by term.</b> \(|+\rangle|0\rangle=\tfrac1{\sqrt2}(|00\rangle+|10\rangle)\). CNOT leaves \(|00\rangle\) alone and turns \(|10\rangle\) into \(|11\rangle\) (it is linear, so it acts on each term):
\[\text{CNOT}\,|+\rangle|0\rangle=\frac1{\sqrt2}(|00\rangle+|11\rangle)=|\Phi^+\rangle\]</p>`,
String.raw`<p><b>(c) Not a product.</b> Suppose \((a|0\rangle+b|1\rangle)(c|0\rangle+d|1\rangle)=ac|00\rangle+ad|01\rangle+bc|10\rangle+bd|11\rangle\). Matching: \(ac=bd=\tfrac1{\sqrt2}\) and \(ad=bc=0\). But \(ad=0\) means \(a=0\) or \(d=0\), which makes \(ac=0\) or \(bd=0\): a contradiction. So the state is entangled. (Quick test: for amplitudes \(\alpha_{00},\alpha_{01},\alpha_{10},\alpha_{11}\), a product state has \(\alpha_{00}\alpha_{11}-\alpha_{01}\alpha_{10}=0\); here it is \(\tfrac12\).)</p>`,
String.raw`<p><b>Measurement.</b> You get \(00\) or \(11\), each with probability \(\tfrac12\), never \(01\) or \(10\). Each qubit alone looks like a fair coin, but the two always agree: measuring one fixes the other.</p>`],
ans:String.raw`(a) \(H^2=I\), so \(H|+\rangle=|0\rangle\); (b) \(\tfrac1{\sqrt2}(|00\rangle+|11\rangle)\); (c) no \(a,b,c,d\) fit (\(\alpha_{00}\alpha_{11}-\alpha_{01}\alpha_{10}=\tfrac12\neq0\)); results \(00\) or \(11\) with probability \(\tfrac12\) each, always equal`,
hint:String.raw`Write \(|+\rangle|0\rangle\) as a sum of basis states before applying CNOT.`}
]}

}});
})();

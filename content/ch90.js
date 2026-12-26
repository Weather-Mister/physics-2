(function(){
const Q=(q,o,a,why,w)=>({q,o,a,why,w});
EM.chapter(90,{
intro:String.raw`<p>Four timed mock papers, two for the midterm and two for the final, each worth 100 points and meant to take about 120 minutes. They were written for this site in the style of a typical first-year calculus-based E&amp;M and optics exam. Work through the chapters first, then use these for timed runs.</p>`,
sections:{
"90.1":{
idea:String.raw`<p>The two written exams are half of your grade, and they test the same few skills again and again: set up an integral or a Gaussian surface, write Kirchhoff or Faraday correctly, and keep track of directions. The mocks here train exactly that under time pressure.</p>`,
body:String.raw`<p>General Physics A part 2 has two written exams. The midterm (week 8) covers chapters 21 to 28: electrostatics, capacitors, DC circuits and magnetic fields. The final (week 16) covers chapters 29 to 37 plus the quantum computing intro: induction, inductance, AC circuits, electromagnetic waves, optics, interference and diffraction, relativity, and qubits. Last year the grade was pre-class 10%, post-class 30%, group discussion 10%, midterm 25% and final 25%.</p>
<h3>What the papers look like</h3>
<p>No past papers from this professor are public, so the four mocks here are written in the style of typical first-year calculus-based E&amp;M and optics exams, with the conceptual flavour of a flipped course that uses concept questions and peer discussion.</p>
<ul><li>About 100 points in about 120 minutes.</li><li>One or two short conceptual questions: explain, rank, or give a direction. These look like the concept questions from class, but you have to justify your answer in a sentence.</li><li>Eight or nine multi-part calculations, 8 to 14 points each. The parts build on each other, so a wrong part (a) can cost you later parts unless you show your method.</li><li>Partial credit goes to a correct setup: the right Gaussian surface, the right loop equation, the right integral with limits.</li></ul>
<h3>A time plan for 120 minutes</h3>
<div class="tablewrap"><table class="t"><tr><th>Minutes</th><th>What to do</th></tr>
<tr><td>0 to 5</td><td>Read every question. Mark the ones you can do fast.</td></tr>
<tr><td>5 to 20</td><td>Do the conceptual questions (8 to 16 points). About one minute per point, and write one clear sentence of reasoning for each part.</td></tr>
<tr><td>20 to 105</td><td>Do the calculations, easiest first. That leaves about 85 minutes for about 85 points, so budget one minute per point: a 12 point question gets about 12 minutes. If you pass the budget, write the setup and move on.</td></tr>
<tr><td>105 to 120</td><td>Go back to what you skipped, then check units, signs and directions.</td></tr></table></div>
<h3>How to practise</h3>
<div class="note"><span class="lab">A routine that works</span><ol><li>Finish the chapters first: Learn, the worked examples, and at least the Applied and Challenge problems.</li><li>About ten days before the exam, sit mock A in one go with the timer. No notes beyond the formula sheet you are allowed.</li><li>Mark it with the step by step solutions. For every lost point, write one line saying why: setup, algebra, sign, or not knowing the idea.</li><li>Redo the questions you lost points on two days later, then sit mock B.</li><li>In the last days, redo the conceptual questions out loud, as if explaining to your discussion group.</li></ol></div>
<h3>Where the points are</h3>
<p>For the midterm, the heavy topics are field calculations (integrating over an arc or rod, Gauss's law with nonuniform charge), capacitors with dielectrics, and circuits (Kirchhoff with two loops, RC with a time constant). Each mock midterm puts about 40 points on fields and potential (chapters 21 to 23; 42 in A and in B), 30 to 40 on capacitors and circuits (24 to 26; 40 in A, 32 in B), and about 20 on magnetism (27 and 28: forces on charges and currents, Biot-Savart, Ampere; 18 in A, 26 in B).</p>
<p>For the final, induction, inductance and AC (chapters 29 to 31) take about half of each mock (54 points in A, 44 in B), waves and optics (32 to 36) about a third (28 in A, 36 in B), and relativity and quantum computing the rest (18 and 20). Chapter 34 (mirrors and lenses) was not on last year's schedule, so it gets only one short part here; check this year's syllabus. The quantum part is short but worth easy points if you can multiply a gate by a state.</p>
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
<h3>Book problems week by week</h3>
<p>Every section's Problems tab ends with a Book practice slide that lists the exact exercise numbers for that section. Here is the whole term in one table (Young &amp; Freedman 15e).</p>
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
<ol class="parts"><li>(a, 2 points) What total charge sits on the inner surface, and on the outer surface?</li><li>(b, 2 points) Is the charge on the inner surface spread uniformly? Is the charge on the outer surface spread uniformly?</li><li>(c, 2 points) Describe the electric field outside the shell (\(r\gt b\)): its magnitude and the point it seems to come from.</li><li>(d, 2 points) The outer surface is now connected to the ground. What changes outside the shell?</li></ol>`,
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
<ol class="parts"><li>(a, 2 points) Rank the bulbs by brightness.</li><li>(b, 2 points) Bulb C is unscrewed. Does A get brighter, dimmer, or stay the same? What about B?</li><li>(c, 2 points) Does the total power delivered by the battery go up or down when C is removed? By what factor?</li><li>(d, 2 points) With all three bulbs back in, a wire with zero resistance is connected across bulb B. What happens to each bulb?</li></ol>`,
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
<ol class="parts"><li>(a, 6 points) Find the electric field at O: its components and its magnitude.</li><li>(b, 3 points) Find the electric potential at O (zero at infinity).</li><li>(c, 3 points) A point charge \(q=-2.00\,\text{nC}\) is brought from far away to O. How much work does the external agent do, and what force (magnitude and direction) acts on \(q\) once it is at O?</li></ol>`,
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
<ol class="parts"><li>(a, 4 points) Use Gauss's law to find \(E(r)\) inside the cylinder.</li><li>(b, 2 points) Find \(E(r)\) outside, and the charge per unit length \(\lambda\).</li><li>(c, 3 points) Evaluate \(E\) at \(r=1.50\,\text{cm}\) and at \(r=6.00\,\text{cm}\).</li><li>(d, 3 points) Find the potential difference \(V(0)-V(R)\) between the axis and the surface.</li></ol>`,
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
<ol class="parts"><li>(a, 4 points) Find the components of \(\vec E(x,y,z)\).</li><li>(b, 2 points) Find \(\vec E\) and its magnitude at \(P=(1.00,\,2.00,\,0.500)\,\text{m}\).</li><li>(c, 2 points) A charge \(q=+3.00\,\mu\text{C}\) moves from \(P\) to the origin. How much work does the electric field do on it?</li><li>(d, 2 points) Find the magnitude of the electric force on \(q\) at \(P\). In which direction should \(q\) start moving to lose potential energy fastest?</li></ol>`,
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
<ol class="parts"><li>(a, 3 points) Find the equivalent capacitance.</li><li>(b, 4 points) Find the charge on and the voltage across each capacitor.</li><li>(c, 2 points) Find the total stored energy.</li><li>(d, 3 points) The battery is disconnected. Then a dielectric with \(\kappa=3.00\) is slid in to fill \(C_3\) completely. Find the new voltage across the network and the new stored energy. Where did the missing energy go?</li></ol>`,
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
<ol class="parts"><li>(a, 6 points) Find the current in each branch, with its direction.</li><li>(b, 3 points) Find \(V_a-V_b\).</li><li>(c, 3 points) Find the power of each battery, and say whether it delivers or absorbs energy. Check energy conservation.</li></ol>`,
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
<ol class="parts"><li>(a, 2 points) Find the time constant.</li><li>(b, 2 points) How long until the charge reaches 80.0% of its final value?</li><li>(c, 2 points) What is the current at that moment?</li><li>(d, 2 points) Once fully charged, how much energy did the battery supply, how much is stored, and how much went into the resistor?</li></ol>`,
steps:[String.raw`<p><b>(a) Time constant.</b> \(\tau=RC=(50.0\times10^3)(20.0\times10^{-6})=1.00\,\text{s}\).</p>`,
String.raw`<p><b>(b) Solve the charging law.</b> \(q=Q_f(1-e^{-t/\tau})\). Setting \(q=0.800Q_f\) gives \(e^{-t/\tau}=0.200\), so \(t=\tau\ln5=1.61\,\text{s}\).</p>`,
String.raw`<p><b>(c) Current decays from \(\mathcal E/R\).</b> \(i=\dfrac{\mathcal E}{R}e^{-t/\tau}=\dfrac{9.00}{50.0\times10^3}(0.200)=3.60\times10^{-5}\,\text{A}=36.0\,\mu\text{A}\).</p>`,
String.raw`<p><b>(d) Energy bookkeeping.</b> The final charge \(Q_f=C\mathcal E=180\,\mu\text{C}\) passed through the battery, so it supplied \(Q_f\mathcal E=C\mathcal E^2=1.62\times10^{-3}\,\text{J}\). Stored: \(\tfrac12C\mathcal E^2=8.10\times10^{-4}\,\text{J}\). The other \(8.10\times10^{-4}\,\text{J}\) became heat in the resistor. Exactly half is lost, whatever \(R\) is.</p>`],
ans:String.raw`(a) \(1.00\,\text{s}\); (b) \(1.61\,\text{s}\); (c) \(36.0\,\mu\text{A}\); (d) battery \(1.62\times10^{-3}\,\text{J}\), stored \(8.10\times10^{-4}\,\text{J}\), resistor \(8.10\times10^{-4}\,\text{J}\)`},

{ref:"Mock midterm A · Q9",title:"Proton and deuteron in a field",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A proton starts from rest, is accelerated through a potential difference of \(2.00\,\text{kV}\), and then moves in the \(+x\) direction into a region of uniform magnetic field \(B=0.250\,\text{T}\) pointing into the page (\(-z\)). Use \(m_p=1.67\times10^{-27}\,\text{kg}\).</p>
<ol class="parts"><li>(a, 2 points) Find its speed entering the field.</li><li>(b, 2 points) Find the radius of its circular path.</li><li>(c, 2 points) Find the frequency of its circular motion. Does it depend on the speed?</li><li>(d, 2 points) Which way does the proton curve as it enters (toward \(+y\) or \(-y\))? A deuteron (charge \(+e\), mass \(2m_p\)) goes through the same accelerating voltage and field. Find its radius.</li></ol>`,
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
<ol class="parts"><li>(a, 4 points) Use the Biot-Savart law to find the field at C due to the semicircle alone.</li><li>(b, 3 points) Find the field at C due to each straight section.</li><li>(c, 3 points) Find the total field at C, magnitude and direction.</li></ol>`,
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
<ol class="parts"><li>(a, 2 points) What is the net force on the dipole?</li><li>(b, 2 points) Which way does the torque turn it, clockwise or counterclockwise? Give the direction of \(\vec\tau=\vec p\times\vec E\).</li><li>(c, 2 points) Rank the potential energy for \(\vec p\) at \(0^\circ\), \(90^\circ\) and \(180^\circ\) to \(\vec E\), highest first.</li><li>(d, 2 points) The same dipole, aligned with the field, is now in a nonuniform field that gets stronger to the right. Is there a net force, and which way?</li></ol>`,
steps:[String.raw`<p><b>(a) Equal and opposite forces.</b> \(+q\) feels \(q\vec E\) to the right and \(-q\) feels \(q\vec E\) to the left. In a uniform field they cancel: net force zero.</p>`,
String.raw`<p><b>(b) The forces form a couple.</b> The force on \(+q\) (up-right end) points right and the force on \(-q\) (down-left end) points left, so the dipole rotates clockwise, toward lining up with \(\vec E\). With \(\vec p\) up-right in the page and \(\vec E\) to the right, \(\vec p\times\vec E\) points into the page, which is clockwise rotation. Its size is \(pE\sin60^\circ\).</p>`,
String.raw`<p><b>(c) Use \(U=-pE\cos\phi\).</b> At \(180^\circ\), \(U=+pE\) (highest); at \(90^\circ\), \(U=0\); at \(0^\circ\), \(U=-pE\) (lowest, the stable orientation). Ranking: \(180^\circ\gt90^\circ\gt0^\circ\).</p>`,
String.raw`<p><b>(d) Nonuniform field.</b> \(+q\) is on the right, where the field is stronger, so the rightward push on it beats the leftward push on \(-q\). Net force to the right, toward the stronger field. This is why a charged comb pulls neutral bits of paper: their induced dipoles are drawn into the stronger field.</p>`],
ans:String.raw`(a) zero; (b) clockwise, \(\vec\tau\) into the page, size \(pE\sin60^\circ\); (c) \(180^\circ\gt90^\circ\gt0^\circ\); (d) yes, toward the stronger field (to the right)`},

{ref:"Mock midterm B · Q2",title:"Which way is the magnetic force?",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>Answer each part with a direction and one sentence of reasoning.</p>
<ol class="parts"><li>(a, 2 points) Two long parallel wires carry currents in the same direction. Do they attract or repel? What if one current is reversed?</li><li>(b, 2 points) An electron moves in the \(+x\) direction through a magnetic field pointing into the page (\(-z\)). Which way is the magnetic force on it?</li><li>(c, 2 points) Can a static magnetic field change the speed of a charged particle? Explain using work.</li><li>(d, 2 points) A rectangular current loop sits in a uniform magnetic field. Is the net force on it zero? Can the net torque be nonzero?</li></ol>`,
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
<ol class="parts"><li>(a, 6 points) Find the net electric force on \(q_3\): components, magnitude and direction.</li><li>(b, 4 points) Find the electric potential at P, and the work an external agent must do to bring a \(+1.00\,\mu\text{C}\) charge from far away to P.</li></ol>`,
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
<ol class="parts"><li>(a, 4 points) Find the electric field at P by integration.</li><li>(b, 3 points) Find the electric potential at P (zero at infinity).</li><li>(c, 3 points) A proton is released from rest at P. Find its speed when it is very far away.</li></ol>`,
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
<ol class="parts"><li>(a, 3 points) Find the charge on the shell's inner surface and on its outer surface.</li><li>(b, 5 points) Find \(E(r)\) in each of the four regions: \(r\lt a\), \(a\lt r\lt b\), \(b\lt r\lt c\), \(r\gt c\).</li><li>(c, 3 points) Evaluate \(E\) at \(r=2.00\), \(6.00\), \(9.00\) and \(12.0\,\text{cm}\).</li><li>(d, 3 points) Find the potential difference \(V(a)-V(b)\) between the sphere's surface and the shell's inner surface.</li></ol>`,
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
<ol class="parts"><li>(a, 3 points) Find the capacitance before and after the slab goes in.</li><li>(b, 2 points) Find the charge on the plates after.</li><li>(c, 3 points) Find the electric field in the air gap and in the slab. Check that they add up to 100 V.</li><li>(d, 2 points) Find the induced charge on the surface of the slab.</li></ol>`,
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
<ol class="parts"><li>(a, 2 points) What resistance is needed?</li><li>(b, 2 points) What length of wire?</li><li>(c, 2 points) Find the current density and the electric field inside the wire.</li><li>(d, 2 points) Two of these heaters are connected in series across \(120\,\text{V}\). What total power do they give?</li></ol>`,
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
<ol class="parts"><li>(a, 3 points) Find the current through \(R_1\) just after S is closed.</li><li>(b, 3 points) Find the current through \(R_1\) and the capacitor voltage a long time later.</li><li>(c, 4 points) Find the time constant for charging. (Hint: what resistance does the capacitor see?)</li><li>(d, 4 points) After a long time, S is opened. Find the time constant for discharging and the time for the capacitor voltage to fall to \(5.00\,\text{V}\).</li></ol>`,
steps:[String.raw`<p><b>(a) An uncharged capacitor acts like a wire.</b> At \(t=0^+\), \(V_C=0\), so \(R_2\) has no voltage and no current. All current goes through \(R_1\) and the capacitor: \(I=\dfrac{\mathcal E}{R_1}=\dfrac{24.0}{4.00\times10^3}=6.00\,\text{mA}\).</p>`,
String.raw`<p><b>(b) A charged capacitor acts like a break.</b> No current reaches the capacitor, so \(R_1\) and \(R_2\) are in series: \(I=\dfrac{24.0}{16.0\times10^3}=1.50\,\text{mA}\). The capacitor sits across \(R_2\): \(V_C=IR_2=18.0\,\text{V}\).</p>`,
String.raw`<p><b>(c) The resistance the capacitor sees.</b> Turn the ideal battery into a wire and look from the capacitor's terminals: \(R_1\) and \(R_2\) are in parallel, \(R_{\text{th}}=\dfrac{(4.00)(12.0)}{16.0}=3.00\,\text{k}\Omega\). So \(\tau_{\text{charge}}=R_{\text{th}}C=(3.00\times10^3)(5.00\times10^{-6})=15.0\,\text{ms}\). (You can also get this by writing the loop and junction rules and solving the differential equation; the exponent comes out the same.)</p>`,
String.raw`<p><b>(d) Discharging through \(R_2\) only.</b> With S open, the capacitor's only path is \(R_2\): \(\tau=R_2C=(12.0\times10^3)(5.00\times10^{-6})=60.0\,\text{ms}\). It starts at \(18.0\,\text{V}\), so \(5.00=18.0\,e^{-t/\tau}\) and \(t=\tau\ln\dfrac{18.0}{5.00}=(60.0\,\text{ms})(1.281)=76.9\,\text{ms}\).</p>`],
ans:String.raw`(a) \(6.00\,\text{mA}\); (b) \(1.50\,\text{mA}\), \(V_C=18.0\,\text{V}\); (c) \(\tau=(R_1\parallel R_2)C=15.0\,\text{ms}\); (d) \(\tau=60.0\,\text{ms}\), \(t=76.9\,\text{ms}\)`},

{ref:"Mock midterm B · Q9",title:"Torque on a coil",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A rectangular coil of 50 turns, \(4.00\,\text{cm}\times6.00\,\text{cm}\), carries \(2.00\,\text{A}\) in a uniform field \(B=0.300\,\text{T}\). The coil's normal (the direction of \(\vec\mu\)) makes \(30.0^\circ\) with \(\vec B\).</p>
<ol class="parts"><li>(a, 2 points) Find the magnitude of the coil's magnetic moment.</li><li>(b, 3 points) Find the torque on the coil. Which way does it turn the coil? What is the largest torque this coil could feel in this field?</li><li>(c, 3 points) The coil is released and swings round until \(\vec\mu\) lines up with \(\vec B\). How much work does the magnetic field do?</li></ol>`,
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
<ol class="parts"><li>(a, 4 points) Use Ampere's law to find \(B(r)\) in the four regions \(r\lt a\), \(a\lt r\lt b\), \(b\lt r\lt c\), \(r\gt c\).</li><li>(b, 4 points) Evaluate \(B\) at \(r=0.500\), \(3.00\), \(4.50\) and \(6.00\,\text{mm}\).</li><li>(c, 2 points) Give the direction of \(\vec B\) between the conductors, and say why the cable doesn't disturb nearby circuits.</li></ol>`,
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
<ol class="parts"><li>(a, 2 points) As the magnet approaches from above, which way does the induced current flow, viewed from above?</li><li>(b, 2 points) After the magnet has passed through and is falling away below, which way does the current flow, viewed from above?</li><li>(c, 2 points) Is the magnet's acceleration less than, equal to, or greater than \(g\) while approaching? While leaving?</li><li>(d, 2 points) The ring is cut so it has a small gap. What changes?</li></ol>`,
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
<ol class="parts"><li>(a, 3 points) When the rod moves at speed \(v\), find the emf and the current in terms of \(v\), and the direction of the current in the rod.</li><li>(b, 3 points) Find the terminal speed.</li><li>(c, 3 points) At terminal speed, compare the power delivered by \(F\) with the power dissipated in \(R\).</li><li>(d, 3 points) Write \(v(t)\) and find the speed at \(t=2.50\,\text{s}\).</li></ol>`,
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
<ol class="parts"><li>(a, 3 points) Find the induced electric field at \(r=2.00\,\text{cm}\) from the centre.</li><li>(b, 3 points) Find the induced electric field at \(r=10.0\,\text{cm}\), outside the region.</li><li>(c, 4 points) A conducting ring of radius \(3.00\,\text{cm}\) and resistance \(0.0200\,\Omega\) is placed concentric with the region. Find the emf, the current, and its direction.</li></ol>`,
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
<ol class="parts"><li>(a, 2 points) Find the time constant.</li><li>(b, 3 points) Find the current at \(t=10.0\,\text{ms}\).</li><li>(c, 2 points) Find \(di/dt\) and the voltage across the inductor just after the switch closes.</li><li>(d, 2 points) Find the final current and the energy stored in the inductor.</li><li>(e, 3 points) Once the current is steady, the inductor is suddenly disconnected from the battery and resistor and connected across an uncharged \(12.0\,\mu\text{F}\) capacitor. Find the angular frequency of the oscillation, the maximum charge on the capacitor, and how long after the switch-over the capacitor first reaches that charge.</li></ol>`,
steps:[String.raw`<p><b>(a) Time constant.</b> \(\tau=L/R=0.300/15.0=2.00\times10^{-2}\,\text{s}=20.0\,\text{ms}\).</p>`,
String.raw`<p><b>(b) Growth law.</b> \(i=\dfrac{\mathcal E}{R}(1-e^{-t/\tau})=0.600(1-e^{-0.500})=0.236\,\text{A}\).</p>`,
String.raw`<p><b>(c) At the first instant the current is still zero.</b> So the resistor has no voltage and the whole \(9.00\,\text{V}\) is across the inductor: \(\dfrac{di}{dt}=\dfrac{\mathcal E}{L}=\dfrac{9.00}{0.300}=30.0\,\text{A/s}\).</p>`,
String.raw`<p><b>(d) Steady state.</b> The inductor acts like a wire: \(I=\mathcal E/R=0.600\,\text{A}\), and \(U=\tfrac12LI^2=\tfrac12(0.300)(0.600)^2=5.40\times10^{-2}\,\text{J}\).</p>`,
String.raw`<p><b>(e) LC oscillation.</b> \(\omega=\dfrac1{\sqrt{LC}}=\dfrac1{\sqrt{(0.300)(12.0\times10^{-6})}}=527\,\text{rad/s}\). All the energy moves to the capacitor: \(\tfrac12LI^2=\dfrac{Q^2}{2C}\), so \(Q=I\sqrt{LC}=I/\omega=\dfrac{0.600}{527}=1.14\times10^{-3}\,\text{C}\). The current starts at its maximum and the charge at zero, so the charge peaks a quarter period later: \(t=\dfrac{\pi}{2\omega}=2.98\times10^{-3}\,\text{s}\).</p>`],
ans:String.raw`(a) \(20.0\,\text{ms}\); (b) \(0.236\,\text{A}\); (c) \(30.0\,\text{A/s}\), \(9.00\,\text{V}\); (d) \(0.600\,\text{A}\), \(5.40\times10^{-2}\,\text{J}\); (e) \(527\,\text{rad/s}\), \(1.14\times10^{-3}\,\text{C}\), \(2.98\,\text{ms}\)`},

{ref:"Mock final A · Q5",title:"A series L-R-C circuit on the mains",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A series circuit has \(R=40.0\,\Omega\), \(L=0.150\,\text{H}\) and \(C=25.0\,\mu\text{F}\), connected to a source of \(120\,\text{V}\) rms at \(60.0\,\text{Hz}\).</p>
<ol class="parts"><li>(a, 3 points) Find \(X_L\), \(X_C\) and the impedance.</li><li>(b, 3 points) Find the rms current and the phase angle. Does the current lead or lag the source voltage?</li><li>(c, 3 points) Find the power factor and the average power delivered.</li><li>(d, 3 points) Find the rms voltage across each of \(R\), \(L\) and \(C\). Their sum is far more than 120 V. Explain why that is not a contradiction.</li></ol>`,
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
<ol class="parts"><li>(a, 3 points) Find the amplitudes \(E_{\max}\) and \(B_{\max}\).</li><li>(b, 2 points) At one instant at some point, \(\vec E\) points in \(+y\) and \(\vec B\) points in \(-z\). Which way is the wave travelling?</li><li>(c, 3 points) A flat, perfectly reflecting sail of area \(100\,\text{m}^2\) faces the Sun squarely. Find the radiation pressure and the force on it. How would the force change if the sail absorbed all the light instead?</li></ol>`,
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
<ol class="parts"><li>(a, 3 points) Find the critical angle for total internal reflection at this face.</li><li>(b, 2 points) A ray hits the face at \(45.0^\circ\) to the normal. Find the angle of the refracted ray in the water.</li><li>(c, 2 points) At what angle of incidence is the reflected light completely polarized? How is it polarized?</li><li>(d, 3 points) Separately: unpolarized light of intensity \(I_0\) passes through three polarizers with axes at \(0^\circ\), \(30.0^\circ\) and \(90.0^\circ\). Find the intensity that comes out.</li></ol>`,
steps:[String.raw`<p><b>(a) Critical angle.</b> TIR is possible because the light goes from higher to lower \(n\). Refraction angle \(90^\circ\) gives \(\sin\theta_c=\dfrac{1.33}{1.52}=0.875\), so \(\theta_c=61.0^\circ\).</p>`,
String.raw`<p><b>(b) Snell's law.</b> \(\sin\theta_2=\dfrac{1.52\sin45.0^\circ}{1.33}=0.808\), so \(\theta_2=53.9^\circ\), bent away from the normal.</p>`,
String.raw`<p><b>(c) Brewster's angle.</b> \(\tan\theta_p=\dfrac{n_2}{n_1}=\dfrac{1.33}{1.52}\), so \(\theta_p=41.2^\circ\). The reflected light is polarized perpendicular to the plane of incidence (parallel to the surface).</p>`,
String.raw`<p><b>(d) Malus's law, one polarizer at a time.</b> The first halves unpolarized light: \(I_0/2\). The second is \(30.0^\circ\) from the first: times \(\cos^230.0^\circ=0.750\). The third is \(60.0^\circ\) from the second: times \(\cos^260.0^\circ=0.250\). Out: \(I=\dfrac{I_0}{2}(0.750)(0.250)=0.0938\,I_0\). Without the middle one, nothing would get through.</p>`],
ans:String.raw`(a) \(61.0^\circ\); (b) \(53.9^\circ\); (c) \(41.2^\circ\), polarized parallel to the surface; (d) \(0.0938\,I_0\)`},

{ref:"Mock final A · Q8",title:"Double slit with a diffraction envelope",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>Light of wavelength \(550\,\text{nm}\) falls on two slits, each \(a=0.0400\,\text{mm}\) wide, with centres \(d=0.200\,\text{mm}\) apart. The screen is \(2.00\,\text{m}\) away. Use small angles.</p>
<ol class="parts"><li>(a, 2 points) Find the spacing between neighbouring bright fringes.</li><li>(b, 2 points) Find the width of the central diffraction maximum on the screen.</li><li>(c, 3 points) Which interference orders are missing? How many bright fringes lie inside the central diffraction maximum?</li><li>(d, 3 points) Find the intensity at \(y=2.00\,\text{mm}\) from the centre, as a fraction of the central intensity.</li></ol>`,
steps:[String.raw`<p><b>(a) Two-slit spacing.</b> \(\Delta y=\dfrac{\lambda L}{d}=\dfrac{(550\times10^{-9})(2.00)}{0.200\times10^{-3}}=5.50\times10^{-3}\,\text{m}=5.50\,\text{mm}\).</p>`,
String.raw`<p><b>(b) Single-slit first zeros.</b> They sit at \(y=\pm\lambda L/a\), so the central maximum is \(\dfrac{2\lambda L}{a}=\dfrac{2(550\times10^{-9})(2.00)}{0.0400\times10^{-3}}=55.0\,\text{mm}\) wide.</p>`,
String.raw`<p><b>(c) Missing orders.</b> An interference maximum (\(d\sin\theta=m\lambda\)) falls on a diffraction zero (\(a\sin\theta=\lambda\)) when \(m=d/a=5\). So \(m=\pm5,\pm10,\dots\) are missing. Inside the central maximum are \(m=0,\pm1,\dots,\pm4\): nine bright fringes.</p>`,
String.raw`<p><b>(d) Multiply the two patterns.</b>
\[\frac I{I_0}=\cos^2\!\left(\frac{\pi dy}{\lambda L}\right)\left[\frac{\sin(\pi ay/\lambda L)}{\pi ay/\lambda L}\right]^2\]
Here \(\dfrac{\pi dy}{\lambda L}=1.142\,\text{rad}\), so \(\cos^2=0.173\); and \(\dfrac{\pi ay}{\lambda L}=0.228\,\text{rad}\), so the envelope factor is \(0.983\). \(I/I_0=0.170\).</p>`],
ans:String.raw`(a) \(5.50\,\text{mm}\); (b) \(55.0\,\text{mm}\); (c) \(m=\pm5,\pm10,\dots\) missing; 9 bright fringes; (d) \(0.170\)`},

{ref:"Mock final A · Q9",title:"A trip to a star",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A star is \(12.0\) light-years from Earth, measured in the Earth's frame. A ship travels there at a constant \(0.800c\). (Ignore acceleration and the motion of the Earth and the star.)</p>
<ol class="parts"><li>(a, 2 points) How long does the trip take according to Earth clocks?</li><li>(b, 3 points) How long does it take according to the ship's clock? Which is the proper time?</li><li>(c, 2 points) How far is the star according to the crew, during the trip?</li><li>(d, 3 points) On the way out the ship broadcasts at \(100\,\text{MHz}\) in its own frame. What frequency is received on Earth?</li></ol>`,
steps:[String.raw`<p><b>(a) Earth frame.</b> \(t=\dfrac{12.0\,\text{ly}}{0.800c}=15.0\,\text{y}\).</p>`,
String.raw`<p><b>(b) The ship's clock is present at both events.</b> Leaving Earth and reaching the star both happen at the ship, so the ship measures the proper time. \(\gamma=\dfrac1{\sqrt{1-0.800^2}}=1.67\), so \(\Delta t_0=\dfrac{15.0}{1.667}=9.00\,\text{y}\).</p>`,
String.raw`<p><b>(c) Length contraction.</b> The 12.0 ly is the proper length (Earth and star are at rest in that frame). The crew sees it contracted: \(L=\dfrac{12.0}{1.667}=7.20\,\text{ly}\). Check: \(7.20\,\text{ly}/0.800c=9.00\,\text{y}\), the same as (b).</p>`,
String.raw`<p><b>(d) Doppler for a receding source.</b> \(f=f_0\sqrt{\dfrac{1-\beta}{1+\beta}}=100\sqrt{\dfrac{0.200}{1.80}}=33.3\,\text{MHz}\).</p>`],
ans:String.raw`(a) \(15.0\,\text{y}\); (b) \(9.00\,\text{y}\), the ship's time is proper; (c) \(7.20\,\text{ly}\); (d) \(33.3\,\text{MHz}\)`},

{ref:"Mock final A · Q10",title:"Measuring one qubit",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A qubit is in the state \(|\psi\rangle=\dfrac1{\sqrt3}|0\rangle+\sqrt{\dfrac23}\,|1\rangle\). The Hadamard gate acts as \(H|0\rangle=\dfrac{|0\rangle+|1\rangle}{\sqrt2}\), \(H|1\rangle=\dfrac{|0\rangle-|1\rangle}{\sqrt2}\), and \(Z|0\rangle=|0\rangle\), \(Z|1\rangle=-|1\rangle\).</p>
<ol class="parts"><li>(a, 2 points) If you measure \(|\psi\rangle\) in the computational basis, what are the probabilities of 0 and 1?</li><li>(b, 3 points) Instead, apply \(H\) first, then measure. Find the new probabilities.</li><li>(c, 1 point) Instead, apply \(Z\) first, then measure. Do the probabilities change? Why?</li><li>(d, 2 points) You measure \(|\psi\rangle\) directly and get 1. You then apply \(H\) and measure again. What are the probabilities now?</li></ol>`,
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
<ol class="parts"><li>(a, 2 points) The whole apparatus is submerged in water (\(n=1.33\)).</li><li>(b, 2 points) The slit separation is doubled, keeping everything else the same.</li><li>(c, 2 points) One slit is covered.</li><li>(d, 2 points) Separately: a thin converging lens of focal length \(10.0\,\text{cm}\) makes a sharp image, on a screen, of a small object \(15.0\,\text{cm}\) in front of it. How far behind the lens is the screen? The top half of the lens is then covered with card. What happens to the image?</li></ol>`,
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
<ol class="parts"><li>(a, 3 points) Write the two-qubit state after the H gate and after the CNOT.</li><li>(b, 2 points) Give the probability of each measurement outcome 00, 01, 10, 11.</li><li>(c, 1 point) If \(q_0\) is measured first and gives 1, what will \(q_1\) give?</li><li>(d, 2 points) Show that the final state cannot be written as a product \((\alpha|0\rangle+\beta|1\rangle)(\gamma|0\rangle+\delta|1\rangle)\).</li></ol>`,
steps:[String.raw`<p><b>(a) After H on \(q_0\).</b> \(|0\rangle\to\dfrac{|0\rangle+|1\rangle}{\sqrt2}\), so the state is \(\dfrac{|00\rangle+|10\rangle}{\sqrt2}\).</p>`,
String.raw`<p><b>(a) After the CNOT.</b> It flips \(q_1\) only when \(q_0=1\): \(|00\rangle\) stays, \(|10\rangle\to|11\rangle\). The state is \(\dfrac{|00\rangle+|11\rangle}{\sqrt2}\), a Bell state.</p>`,
String.raw`<p><b>(b) Probabilities.</b> \(P(00)=P(11)=\tfrac12\), \(P(01)=P(10)=0\). Each qubit on its own looks like a fair coin, but the two always agree.</p>`,
String.raw`<p><b>(c) Perfect correlation.</b> Getting 1 for \(q_0\) leaves only the \(|11\rangle\) part, so \(q_1\) gives 1 with certainty.</p>`,
String.raw`<p><b>(d) No product fits.</b> Expanding, the product has amplitudes \(\alpha\gamma\) for \(|00\rangle\), \(\alpha\delta\) for \(|01\rangle\), \(\beta\gamma\) for \(|10\rangle\) and \(\beta\delta\) for \(|11\rangle\). We need \(\alpha\delta=0\) and \(\beta\gamma=0\), while \(\alpha\gamma=\beta\delta=1/\sqrt2\neq0\). But \(\alpha\gamma\neq0\) means \(\alpha\neq0\), so \(\delta=0\), which makes \(\beta\delta=0\): a contradiction. The state is entangled.</p>`],
ans:String.raw`(a) \(\tfrac{1}{\sqrt2}(|00\rangle+|10\rangle)\), then \(\tfrac{1}{\sqrt2}(|00\rangle+|11\rangle)\); (b) \(\tfrac12,0,0,\tfrac12\); (c) 1 with certainty; (d) the conditions contradict each other, so it is entangled`},

{ref:"Mock final B · Q3",title:"An AC generator",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A coil of 100 turns, each of area \(0.0200\,\text{m}^2\), spins at \(50.0\,\text{rev/s}\) about an axis perpendicular to a uniform field \(B=0.250\,\text{T}\). Its ends connect to a \(40.0\,\Omega\) resistor; the coil's own resistance is negligible. At \(t=0\) the plane of the coil is perpendicular to \(\vec B\).</p>
<ol class="parts"><li>(a, 3 points) Write the flux through the coil and the emf as functions of time, and find the peak emf.</li><li>(b, 3 points) Find the peak current and the average power delivered to the resistor.</li><li>(c, 2 points) Find the largest torque that must be applied to keep the coil turning at constant speed.</li><li>(d, 2 points) If the coil spins twice as fast, by what factors do the peak emf and the average power change?</li></ol>`,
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
<ol class="parts"><li>(a, 3 points) Find the rate \(dE/dt\) at which the field between the plates grows.</li><li>(b, 3 points) Find the displacement current through a circle of radius \(r=2.00\,\text{cm}\) centred between the plates.</li><li>(c, 2 points) Find the magnetic field at \(r=2.00\,\text{cm}\) between the plates.</li><li>(d, 2 points) Find the magnetic field at \(r=10.0\,\text{cm}\) from the axis, still in the plane midway between the plates.</li></ol>`,
steps:[String.raw`<p><b>(a) Field grows with the charge.</b> \(E=\dfrac{q}{\epsilon_0\pi R^2}\), so \(\dfrac{dE}{dt}=\dfrac{i}{\epsilon_0\pi R^2}=\dfrac{2.00}{(8.85\times10^{-12})\pi(0.0500)^2}=2.88\times10^{13}\,\text{V/(m}\cdot\text{s)}\).</p>`,
String.raw`<p><b>(b) Displacement current.</b> \(i_D=\epsilon_0\dfrac{d\Phi_E}{dt}\). The circle catches the fraction \(r^2/R^2\) of the flux: \(i_D=i\dfrac{r^2}{R^2}=2.00\cdot\dfrac{4.00}{25.0}=0.320\,\text{A}\).</p>`,
String.raw`<p><b>(c) Ampere-Maxwell law.</b> \(B(2\pi r)=\mu_0i_D\), so \(B=\dfrac{\mu_0ir}{2\pi R^2}=\dfrac{(4\pi\times10^{-7})(2.00)(0.0200)}{2\pi(0.0500)^2}=3.20\times10^{-6}\,\text{T}\).</p>`,
String.raw`<p><b>(d) Outside the plates.</b> A circle of radius \(10.0\,\text{cm}\) catches all the flux, so \(i_D=i\) and \(B=\dfrac{\mu_0i}{2\pi r}=\dfrac{(4\pi\times10^{-7})(2.00)}{2\pi(0.100)}=4.00\times10^{-6}\,\text{T}\): the same as next to the wire.</p>`],
ans:String.raw`(a) \(2.88\times10^{13}\,\text{V/(m}\cdot\text{s)}\); (b) \(0.320\,\text{A}\); (c) \(3.20\times10^{-6}\,\text{T}\); (d) \(4.00\times10^{-6}\,\text{T}\)`},

{ref:"Mock final B · Q5",title:"A solenoid and a pickup coil",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A long solenoid has length \(0.500\,\text{m}\), radius \(2.00\,\text{cm}\) and \(1000\) turns. A short coil of \(50\) turns is wound tightly around its middle. Treat the solenoid's field as uniform inside and zero outside.</p>
<ol class="parts"><li>(a, 3 points) Find the mutual inductance.</li><li>(b, 3 points) The solenoid current falls steadily from \(4.00\,\text{A}\) to zero in \(20.0\,\text{ms}\). Find the emf induced in the coil. Relative to the solenoid current, which way does the induced current in the coil circulate?</li><li>(c, 3 points) Find the solenoid's self-inductance and the energy stored when it carries \(4.00\,\text{A}\).</li><li>(d, 3 points) Check (c) by computing the energy density inside the solenoid and multiplying by its volume.</li></ol>`,
steps:[String.raw`<p><b>(a) Flux through the coil from the solenoid.</b> \(B_1=\mu_0\dfrac{N_1}{\ell}i_1\), through area \(A=\pi(0.0200)^2=1.257\times10^{-3}\,\text{m}^2\). \(M=\dfrac{N_2B_1A}{i_1}=\dfrac{\mu_0N_1N_2A}{\ell}=\dfrac{(4\pi\times10^{-7})(1000)(50)(1.257\times10^{-3})}{0.500}=1.58\times10^{-4}\,\text{H}\).</p>`,
String.raw`<p><b>(b) Induced emf.</b> \(|\mathcal E_2|=M\left|\dfrac{di_1}{dt}\right|=(1.58\times10^{-4})\dfrac{4.00}{0.0200}=3.16\times10^{-2}\,\text{V}\). The flux is falling, so the coil's current tries to keep it up: it circulates in the same sense as the solenoid current.</p>`,
String.raw`<p><b>(c) Self-inductance.</b> \(L=\dfrac{\mu_0N_1^2A}{\ell}=\dfrac{(4\pi\times10^{-7})(1000)^2(1.257\times10^{-3})}{0.500}=3.16\times10^{-3}\,\text{H}\). Energy \(U=\tfrac12LI^2=\tfrac12(3.16\times10^{-3})(4.00)^2=2.53\times10^{-2}\,\text{J}\).</p>`,
String.raw`<p><b>(d) Energy density.</b> \(B=\mu_0nI=(4\pi\times10^{-7})(2000)(4.00)=1.005\times10^{-2}\,\text{T}\), \(u=\dfrac{B^2}{2\mu_0}=40.2\,\text{J/m}^3\). Volume \(\pi r^2\ell=6.28\times10^{-4}\,\text{m}^3\). \(U=uV=2.53\times10^{-2}\,\text{J}\), matching (c).</p>`],
ans:String.raw`(a) \(1.58\times10^{-4}\,\text{H}\); (b) \(3.16\times10^{-2}\,\text{V}\), same sense as the solenoid current; (c) \(3.16\times10^{-3}\,\text{H}\), \(2.53\times10^{-2}\,\text{J}\); (d) \(u=40.2\,\text{J/m}^3\), \(uV=2.53\times10^{-2}\,\text{J}\)`},

{ref:"Mock final B · Q6",title:"Resonance, and the transformer feeding it",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>A series circuit has \(R=10.0\,\Omega\), \(L=50.0\,\text{mH}\) and \(C=2.00\,\mu\text{F}\), driven by a \(20.0\,\text{V}\) rms source whose frequency can be tuned.</p>
<ol class="parts"><li>(a, 2 points) Find the resonant angular frequency.</li><li>(b, 4 points) At resonance, find the rms current and the rms voltage across the inductor. How can it be bigger than the source voltage?</li><li>(c, 3 points) The resistor is swapped for a \(20.0\,\Omega\) one. Find the new resonant angular frequency, and the rms current, the rms inductor voltage and the average power at resonance. What does a bigger \(R\) do to the shape of the resonance curve?</li><li>(d, 3 points) With the original \(10.0\,\Omega\) resistor back in, the 20.0 V source is the secondary of an ideal transformer whose primary is on \(110\,\text{V}\) rms. Find the turns ratio \(N_1/N_2\) and the primary rms current when the circuit is at resonance.</li></ol>`,
steps:[String.raw`<p><b>(a) Resonance.</b> \(\omega_0=\dfrac1{\sqrt{LC}}=\dfrac1{\sqrt{(0.0500)(2.00\times10^{-6})}}=3.16\times10^3\,\text{rad/s}\).</p>`,
String.raw`<p><b>(b) At resonance \(Z=R\).</b> \(I_{\text{rms}}=20.0/10.0=2.00\,\text{A}\). \(X_L=\omega_0L=158\,\Omega\), so \(V_L=I X_L=316\,\text{V}\) rms. The capacitor has the same 316 V, but exactly out of phase with the inductor's, so the two cancel in the loop sum. Only the resistor's 20.0 V is left to match the source.</p>`,
String.raw`<p><b>(c) \(\omega_0\) doesn't involve R.</b> \(\omega_0=1/\sqrt{LC}\) is still \(3.16\times10^3\,\text{rad/s}\). At resonance \(Z=R=20.0\,\Omega\), so \(I_{\text{rms}}=20.0/20.0=1.00\,\text{A}\), \(V_L=IX_L=(1.00)(158)=158\,\text{V}\) and \(P=I_{\text{rms}}^2R=20.0\,\text{W}\) (it was 40.0 W).</p>`,
String.raw`<p><b>(c) Shape of the curve.</b> Far from resonance \(Z\approx|X_L-X_C|\), which doesn't depend on \(R\), so the current there hardly changes. Only the peak drops (from 2.00 A to 1.00 A). The resonance curve becomes lower and broader: a bigger resistance makes the circuit less selective, which is why a radio tuner needs a small \(R\).</p>`,
String.raw`<p><b>(d) Ideal transformer.</b> \(\dfrac{N_1}{N_2}=\dfrac{V_1}{V_2}=\dfrac{110}{20.0}=5.50\). Power in equals power out: \(I_1=\dfrac{V_2I_2}{V_1}=\dfrac{(20.0)(2.00)}{110}=0.364\,\text{A}\).</p>`],
ans:String.raw`(a) \(3.16\times10^3\,\text{rad/s}\); (b) \(2.00\,\text{A}\), \(316\,\text{V}\); the capacitor's voltage cancels it; (c) \(\omega_0\) unchanged, \(1.00\,\text{A}\), \(158\,\text{V}\), \(20.0\,\text{W}\); lower, broader peak; (d) \(5.50\), \(0.364\,\text{A}\)`},

{ref:"Mock final B · Q7",title:"A radio station",size:"Exam question",pts:"8 points",mock:true,
q:String.raw`<p>A radio transmitter radiates \(50.0\,\text{kW}\) equally in all directions at \(100\,\text{MHz}\).</p>
<ol class="parts"><li>(a, 3 points) Find the intensity \(10.0\,\text{km}\) away.</li><li>(b, 3 points) Find \(E_{\max}\) and \(B_{\max}\) there.</li><li>(c, 2 points) The wave reflects off a large metal wall and forms a standing wave. How far apart are neighbouring nodes of \(\vec E\)? Where are the nodes of \(\vec B\)?</li></ol>`,
steps:[String.raw`<p><b>(a) Spread over a sphere.</b> \(I=\dfrac{P}{4\pi r^2}=\dfrac{5.00\times10^4}{4\pi(1.00\times10^4)^2}=3.98\times10^{-5}\,\text{W/m}^2\).</p>`,
String.raw`<p><b>(b) Amplitudes.</b> \(E_{\max}=\sqrt{\dfrac{2I}{c\epsilon_0}}=\sqrt{\dfrac{2(3.98\times10^{-5})}{(3.00\times10^8)(8.85\times10^{-12})}}=0.173\,\text{V/m}\), and \(B_{\max}=E_{\max}/c=5.77\times10^{-10}\,\text{T}\).</p>`,
String.raw`<p><b>(c) Standing wave.</b> \(\lambda=c/f=3.00\,\text{m}\), and nodes of \(\vec E\) are \(\lambda/2=1.50\,\text{m}\) apart, with one at the metal surface (a conductor forces \(E_\parallel=0\)). The nodes of \(\vec B\) sit halfway between, at the antinodes of \(\vec E\), a quarter wavelength (\(0.750\,\text{m}\)) from each \(\vec E\) node.</p>`],
ans:String.raw`(a) \(3.98\times10^{-5}\,\text{W/m}^2\); (b) \(0.173\,\text{V/m}\), \(5.77\times10^{-10}\,\text{T}\); (c) \(1.50\,\text{m}\); \(\vec B\) nodes halfway between \(\vec E\) nodes`},

{ref:"Mock final B · Q8",title:"Oil on water, and a coated lens",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A film of oil (\(n=1.45\)) of thickness \(380\,\text{nm}\) floats on water (\(n=1.33\)). White light shines straight down on it, and you look at the reflected light. Take visible light as \(400\) to \(700\,\text{nm}\).</p>
<figure class="figure"><svg viewBox="0 0 300 170" role="img" aria-label="Air above, an oil layer, and water below; light reflects from both surfaces of the oil">
<text x="20" y="30">air, n = 1.00</text><rect class="z" x="20" y="60" width="260" height="40"/><line class="s" x1="20" y1="60" x2="280" y2="60"/><line class="s" x1="20" y1="100" x2="280" y2="100"/><text x="196" y="86">oil, n = 1.45</text><text x="20" y="140">water, n = 1.33</text>
<line class="a" x1="90" y1="15" x2="110" y2="60"/><line class="a" x1="110" y1="60" x2="130" y2="15"/><line class="a" x1="110" y1="60" x2="128" y2="100"/><line class="a" x1="128" y1="100" x2="146" y2="60"/><line class="a" x1="146" y1="60" x2="166" y2="15"/>
<text x="50" y="86">t = 380 nm</text></svg><figcaption>Rays are drawn slanted for clarity; the light actually arrives straight down.</figcaption></figure>
<ol class="parts"><li>(a, 4 points) Which visible wavelengths are strongly reflected?</li><li>(b, 3 points) Which visible wavelength is reflected most weakly? What colour does the film look?</li><li>(c, 3 points) Separately: find the thinnest coating of MgF\(_2\) (\(n=1.38\)) on glass (\(n=1.52\)) that cancels reflected light of \(550\,\text{nm}\).</li></ol>`,
steps:[String.raw`<p><b>(a) Count the phase flips.</b> At the top (air to oil, low to high \(n\)) the reflection flips by half a wavelength. At the bottom (oil to water, high to low \(n\)) there is no flip. One flip, so bright reflection needs \(2nt=\left(m+\tfrac12\right)\lambda\). Here \(2nt=2(1.45)(380)=1102\,\text{nm}\).</p>`,
String.raw`<p><b>(a) Try orders.</b> \(m=0\): \(2204\,\text{nm}\); \(m=1\): \(735\,\text{nm}\) (just past red); \(m=2\): \(441\,\text{nm}\); \(m=3\): \(315\,\text{nm}\) (ultraviolet). The only strongly reflected visible wavelength is \(441\,\text{nm}\) (violet-blue).</p>`,
String.raw`<p><b>(b) Dark reflection.</b> With one flip, cancellation needs \(2nt=m\lambda\): \(m=2\) gives \(551\,\text{nm}\), and \(m=1\), \(m=3\) fall outside the visible range. Green is missing, blue-violet is strong, and deep red near the \(735\,\text{nm}\) order is still fairly strong, so the film looks violet to purple.</p>`,
String.raw`<p><b>(c) Coating on glass.</b> Air to MgF\(_2\) and MgF\(_2\) to glass both go low to high \(n\): two flips, which cancel. So destructive reflection needs \(2nt=\tfrac12\lambda\) for the thinnest film: \(t=\dfrac{\lambda}{4n}=\dfrac{550}{4(1.38)}=99.6\,\text{nm}\).</p>`],
ans:String.raw`(a) \(441\,\text{nm}\); (b) \(551\,\text{nm}\); it looks violet to purple; (c) \(99.6\,\text{nm}\)`},

{ref:"Mock final B · Q9",title:"Splitting the sodium doublet",size:"Exam question",pts:"10 points",mock:true,
q:String.raw`<p>A diffraction grating has \(600\) lines per millimetre. Sodium light containing two close wavelengths, \(589.0\,\text{nm}\) and \(589.6\,\text{nm}\), falls on it at normal incidence.</p>
<ol class="parts"><li>(a, 3 points) Find the angle of the first-order maximum for \(589.0\,\text{nm}\).</li><li>(b, 2 points) What is the highest order that can be seen?</li><li>(c, 3 points) In that highest order, find the angular separation of the two lines.</li><li>(d, 2 points) What is the smallest number of illuminated lines needed to resolve the two wavelengths in that order?</li></ol>`,
steps:[String.raw`<p><b>(a) Grating equation.</b> \(d=\dfrac{1\,\text{mm}}{600}=1.667\,\mu\text{m}\). \(\sin\theta_1=\dfrac{\lambda}{d}=\dfrac{0.5890}{1.6667}=0.3534\), so \(\theta_1=20.7^\circ\).</p>`,
String.raw`<p><b>(b) Highest order.</b> \(\sin\theta\le1\) needs \(m\le d/\lambda=2.83\). So \(m=2\) is the highest.</p>`,
String.raw`<p><b>(c) Second order.</b> \(\theta=\arcsin\dfrac{2(589.0)}{1666.67}=44.975^\circ\) and \(\arcsin\dfrac{2(589.6)}{1666.67}=45.033^\circ\). The separation is \(0.0583^\circ\), or \(1.02\times10^{-3}\,\text{rad}\).</p>`,
String.raw`<p><b>(d) Resolving power.</b> Needed: \(R=\dfrac{\lambda}{\Delta\lambda}=\dfrac{589.3}{0.6}=982.2\) (using the average wavelength). For a grating \(R=Nm\), so \(N=\dfrac{982.2}{2}=491.1\). \(N\) must be a whole number at least this big, so at least 492 lines must be lit to separate the two lines in second order.</p>`],
ans:String.raw`(a) \(20.7^\circ\); (b) \(m=2\); (c) \(0.0583^\circ\) (\(1.02\times10^{-3}\,\text{rad}\)); (d) 492 lines (\(N\ge491.1\))`},

{ref:"Mock final B · Q10",title:"Two events and a fast proton",size:"Exam question",pts:"12 points",mock:true,
q:String.raw`<p>Use \(c=3.00\times10^8\,\text{m/s}\) and \(m_p=1.67\times10^{-27}\,\text{kg}\).</p>
<ol class="parts"><li>(a, 4 points) In frame S, event 1 happens at \(x=0\), \(t=0\) and event 2 at \(x=600\,\text{m}\), \(t=1.00\,\mu\text{s}\). Frame S′ moves at \(0.600c\) in \(+x\) (origins coincide at \(t=t'=0\)). Find \(x'\) and \(t'\) of event 2. Which event happens first in S′? Could event 1 have caused event 2?</li><li>(b, 4 points) A proton has total energy equal to three times its rest energy. Find its speed and its kinetic energy.</li><li>(c, 4 points) Find its momentum, and check that \(E^2=(pc)^2+(mc^2)^2\).</li></ol>`,
steps:[String.raw`<p><b>(a) Lorentz transformation.</b> \(\gamma=\dfrac1{\sqrt{1-0.600^2}}=1.25\), \(v=1.80\times10^8\,\text{m/s}\).
\[\begin{aligned}x'&=\gamma(x-vt)=1.25(600-180)=525\,\text{m}\\ t'&=\gamma\left(t-\frac{vx}{c^2}\right)=1.25\left(1.00-1.20\right)\mu\text{s}=-0.250\,\mu\text{s}\end{aligned}\]</p>`,
String.raw`<p><b>(a) Order and cause.</b> In S′ event 2 happens first (\(t'\lt0\)). In S, light covers only \(ct=300\,\text{m}\) in \(1.00\,\mu\text{s}\), less than the \(600\,\text{m}\) separation, so no signal could link them: the interval is spacelike. The order of spacelike events can flip between frames, so there is no contradiction. Event 1 cannot have caused event 2.</p>`,
String.raw`<p><b>(b) Speed from \(\gamma\).</b> \(E=\gamma mc^2=3mc^2\), so \(\gamma=3\) and \(\beta=\sqrt{1-1/9}=\dfrac{\sqrt8}{3}=0.943\): \(v=2.83\times10^8\,\text{m/s}\). Rest energy \(mc^2=(1.67\times10^{-27})(3.00\times10^8)^2=1.503\times10^{-10}\,\text{J}\), so \(K=(\gamma-1)mc^2=3.01\times10^{-10}\,\text{J}\).</p>`,
String.raw`<p><b>(c) Momentum.</b> \(p=\gamma mv=3(1.67\times10^{-27})(2.83\times10^8)=1.42\times10^{-18}\,\text{kg}\cdot\text{m/s}\). Check: \(pc=4.25\times10^{-10}\,\text{J}\), and \(\sqrt{(4.25\times10^{-10})^2+(1.50\times10^{-10})^2}=4.51\times10^{-10}\,\text{J}=3mc^2\). It matches.</p>`],
ans:String.raw`(a) \(x'=525\,\text{m}\), \(t'=-0.250\,\mu\text{s}\); event 2 first in S′; no causal link (spacelike); (b) \(2.83\times10^8\,\text{m/s}\), \(3.01\times10^{-10}\,\text{J}\); (c) \(1.42\times10^{-18}\,\text{kg}\cdot\text{m/s}\), \(\sqrt{(pc)^2+(mc^2)^2}=4.51\times10^{-10}\,\text{J}=3mc^2\)`}
]}
}});
})();

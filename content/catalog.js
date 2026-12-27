/* Course map: units -> chapters -> sections. Chapter and section titles follow Young and Freedman, University Physics with Modern Physics, 15th edition. Small book sections are grouped. */
window.CATALOG = {
  book: "Young and Freedman, University Physics with Modern Physics, 15th edition",
  units: [
    { id: "mid", name: "Before the midterm", color: "mid",
      blurb: "Electrostatics, circuits and magnetic fields: chapters 21 to 28, weeks 1 to 8.",
      chapters: [
        { n: 21, pages: "Week 1", title: "Electric Charge and Electric Field", sections: [
          ["21.1", "Electric charge, conductors and induced charges"],
          ["21.3", "Coulomb's law"],
          ["21.4", "Electric field and electric forces"],
          ["21.5", "Electric-field calculations"],
          ["21.6", "Field lines and electric dipoles"] ] },
        { n: 22, pages: "Week 2", title: "Gauss's Law", sections: [
          ["22.1", "Charge and electric flux"],
          ["22.2", "Calculating electric flux"],
          ["22.3", "Gauss's law"],
          ["22.4", "Applications of Gauss's law"],
          ["22.5", "Charges on conductors"] ] },
        { n: 23, pages: "Week 3", title: "Electric Potential", sections: [
          ["23.1", "Electric potential energy"],
          ["23.2", "Electric potential"],
          ["23.3", "Calculating electric potential"],
          ["23.4", "Equipotential surfaces"],
          ["23.5", "Potential gradient"] ] },
        { n: 24, pages: "Week 4", title: "Capacitance and Dielectrics", sections: [
          ["24.1", "Capacitors and capacitance"],
          ["24.2", "Capacitors in series and parallel"],
          ["24.3", "Energy storage and electric-field energy"],
          ["24.4", "Dielectrics"],
          ["24.5", "Induced charge and Gauss's law in dielectrics"] ] },
        { n: 25, pages: "Week 5", title: "Current, Resistance, and Electromotive Force", sections: [
          ["25.1", "Current"],
          ["25.2", "Resistivity and resistance"],
          ["25.4", "Electromotive force and circuits"],
          ["25.5", "Energy and power in circuits"],
          ["25.6", "Theory of metallic conduction"] ] },
        { n: 26, pages: "Week 6", title: "Direct-Current Circuits", sections: [
          ["26.1", "Resistors in series and parallel"],
          ["26.2", "Kirchhoff's rules"],
          ["26.3", "Electrical measuring instruments"],
          ["26.4", "R-C circuits"],
          ["26.5", "Power distribution systems"] ] },
        { n: 27, pages: "Week 7", title: "Magnetic Field and Magnetic Forces", sections: [
          ["27.1", "Magnetism, magnetic field and flux"],
          ["27.4", "Motion of charged particles in a magnetic field"],
          ["27.5", "Applications: velocity selector, mass spectrometer, cyclotron"],
          ["27.6", "Magnetic force on a current-carrying conductor"],
          ["27.7", "Force and torque on a current loop, and the motor"],
          ["27.9", "The Hall effect"] ] },
        { n: 28, pages: "Week 8", title: "Sources of Magnetic Field", sections: [
          ["28.1", "Field of a moving charge and the Biot-Savart law"],
          ["28.3", "Field of a straight wire and force between wires"],
          ["28.5", "Field of a circular current loop"],
          ["28.6", "Ampere's law"],
          ["28.7", "Applications of Ampere's law"],
          ["28.8", "Magnetic materials"] ] } ] },
    { id: "fin", name: "After the midterm", color: "fin",
      blurb: "Induction, AC, waves, optics, relativity and a first look at quantum computing: weeks 9 to 16.",
      chapters: [
        { n: 29, pages: "Week 9", title: "Electromagnetic Induction", sections: [
          ["29.2", "Faraday's law"],
          ["29.3", "Lenz's law"],
          ["29.4", "Motional emf"],
          ["29.5", "Induced electric fields and eddy currents"],
          ["29.7", "Displacement current and Maxwell's equations"] ] },
        { n: 30, pages: "Week 10", title: "Inductance", sections: [
          ["30.1", "Mutual inductance"],
          ["30.2", "Self-inductance and inductors"],
          ["30.3", "Magnetic-field energy"],
          ["30.4", "The R-L circuit"],
          ["30.5", "The L-C circuit"],
          ["30.6", "The L-R-C series circuit"] ] },
        { n: 31, pages: "Week 11", title: "Alternating Current", sections: [
          ["31.1", "Phasors and alternating currents"],
          ["31.2", "Resistance and reactance"],
          ["31.3", "The L-R-C series circuit"],
          ["31.4", "Power in AC circuits"],
          ["31.5", "Resonance"],
          ["31.6", "Transformers"] ] },
        { n: 32, pages: "Week 12", title: "Electromagnetic Waves", sections: [
          ["32.1", "Maxwell's equations and electromagnetic waves"],
          ["32.2", "Plane waves and the speed of light"],
          ["32.3", "Sinusoidal electromagnetic waves"],
          ["32.4", "Energy and momentum in electromagnetic waves"],
          ["32.5", "Standing electromagnetic waves"] ] },
        { n: 33, pages: "Week 13", title: "The Nature and Propagation of Light", sections: [
          ["33.1", "The nature of light"],
          ["33.2", "Reflection and refraction"],
          ["33.3", "Total internal reflection"],
          ["33.4", "Dispersion"],
          ["33.5", "Polarization"],
          ["33.6", "Scattering and Huygens's principle"] ] },
        { n: 34, pages: "Not on last year's schedule", title: "Geometric Optics", sections: [
          ["34.1", "Plane mirrors and plane surfaces"],
          ["34.2", "Spherical mirrors"],
          ["34.3", "Refraction at a spherical surface"],
          ["34.4", "Thin lenses"],
          ["34.5", "Optical instruments"] ] },
        { n: 35, pages: "Week 14", title: "Interference", sections: [
          ["35.1", "Interference and coherent sources"],
          ["35.2", "Two-source interference of light"],
          ["35.3", "Intensity in interference patterns"],
          ["35.4", "Interference in thin films"],
          ["35.5", "The Michelson interferometer"] ] },
        { n: 36, pages: "Week 14", title: "Diffraction", sections: [
          ["36.1", "Fresnel and Fraunhofer diffraction"],
          ["36.2", "Single-slit diffraction and its intensity"],
          ["36.4", "Multiple slits"],
          ["36.5", "The diffraction grating"],
          ["36.6", "X-ray diffraction"],
          ["36.7", "Circular apertures, resolving power and holography"] ] },
        { n: 37, pages: "Week 15", title: "Relativity", sections: [
          ["37.1", "Invariance of physical laws and simultaneity"],
          ["37.3", "Relativity of time intervals"],
          ["37.4", "Relativity of length"],
          ["37.5", "The Lorentz transformations"],
          ["37.6", "The Doppler effect for light"],
          ["37.7", "Relativistic momentum"],
          ["37.8", "Relativistic work and energy"] ] },
        { n: 38, warm: "Quantum computing", pages: "Week 16, not in the book", title: "Intro to quantum computation", sections: [
          ["38.1", "Qubits and superposition"],
          ["38.2", "Measurement and probability"],
          ["38.3", "Single-qubit gates"],
          ["38.4", "Two qubits and entanglement"],
          ["38.5", "Quantum circuits and a first algorithm"] ] } ] },
    { id: "ex", name: "Exam practice", color: "ex",
      blurb: "How the exams work, six timed mock papers, and the derivations exams ask for.",
      chapters: [
        { n: 90, label: "Exam practice", title: "Mock exams", sections: [
          ["90.1", "How the exams work"],
          ["90.2", "Mock midterm A (ch 21 to 28)"],
          ["90.3", "Mock midterm B (ch 21 to 28)"],
          ["90.4", "Mock final A (ch 29 to 37 and quantum)"],
          ["90.5", "Mock final B (ch 29 to 37 and quantum)"],
          ["90.6", "Mock midterm C (ch 21 to 28)"],
          ["90.7", "Mock final C (ch 29 to 37 and quantum)"],
          ["90.8", "Derivations for the midterm (ch 21 to 28)"],
          ["90.9", "Derivations for the final (ch 29 to 37)"] ] } ] }
  ]
};

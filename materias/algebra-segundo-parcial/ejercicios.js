registerExercises('algebra-segundo-parcial', '2', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 2</span>Considerá el sistema <span class=\"tex\">\\begin{cases} 2x+2y-2kz=2 \\\\ x+2y+z=0 \\\\ 3x+5y+k^2z=k^2 \\end{cases}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Si <span class=\"tex\">k=2</span> el sistema es compatible indeterminado.",
   "Si <span class=\"tex\">k=-1</span> el sistema es incompatible.",
   "Si <span class=\"tex\">k=1</span> el sistema es compatible indeterminado.",
   "Si <span class=\"tex\">k=-2</span> el sistema es compatible determinado."
  ],
  "c": 2,
  "ex": "<p><b>Tipo 1 · clasificar un sistema con parámetro <span class=\"tex\">k</span></b></p><p>Triangulamos. Primero dividimos <span class=\"tex\">F_1</span> por <span class=\"tex\">2</span>: <span class=\"tex\">x+y-kz=1</span>. Después <span class=\"tex\">F_2\\to F_2-F_1</span> y <span class=\"tex\">F_3\\to F_3-3F_1</span> dan <span class=\"tex\">y+(k+1)z=-1</span> y <span class=\"tex\">2y+(k^2+3k)z=k^2-3</span>. Por último <span class=\"tex\">F_3\\to F_3-2F_2</span>. Queda:</p>\n<div class=\"tex\">\\begin{cases} x+y-kz=1\\\\ y+(k+1)z=-1\\\\ (k-1)(k+2)\\,z=(k-1)(k+1)\\end{cases}</div>\n<p>(usamos <span class=\"tex\">k^2+k-2=(k-1)(k+2)</span> y <span class=\"tex\">k^2-1=(k-1)(k+1)</span>). Todo depende de la última ecuación:</p>\n<ul>\n<li><span class=\"tex\">k=1</span>: queda <span class=\"tex\">0\\cdot z=0</span>, siempre cierta. <span class=\"tex\">z</span> queda libre: <b>compatible indeterminado</b>.</li>\n<li><span class=\"tex\">k=-2</span>: queda <span class=\"tex\">0\\cdot z=3</span>, imposible: <b>incompatible</b>.</li>\n<li>cualquier otro <span class=\"tex\">k</span>: <span class=\"tex\">z=\\frac{k+1}{k+2}</span> y de ahí salen <span class=\"tex\">y</span> y <span class=\"tex\">x</span>: <b>compatible determinado</b>.</li>\n</ul><p>La correcta es la <b>(C)</b>: con <span class=\"tex\">k=1</span> el sistema es compatible indeterminado.</p>\n<p>(A) es falsa: <span class=\"tex\">k=2</span> no es crítico (<span class=\"tex\">(k-1)(k+2)=4\\neq0</span>), así que es compatible determinado, no indeterminado. (B) es falsa: con <span class=\"tex\">k=-1</span> el coeficiente es <span class=\"tex\">(k-1)(k+2)=-2\\neq0</span>, queda <span class=\"tex\">-2z=0</span> y <span class=\"tex\">z=0</span>: compatible determinado, no incompatible. (D) es falsa: con <span class=\"tex\">k=-2</span> el sistema es incompatible, no determinado.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 5 · ej. 2</span>Considerá el sistema <span class=\"tex\">\\begin{cases} 2x+2y-2kz=2 \\\\ x+2y+z=0 \\\\ 3x+5y+k^2z=k^2 \\end{cases}</span> Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Si <span class=\"tex\">k=2</span> el sistema es compatible indeterminado.",
   "Si <span class=\"tex\">k=1</span> el sistema es compatible determinado.",
   "Si <span class=\"tex\">k=-1</span> el sistema es incompatible.",
   "Si <span class=\"tex\">k=-2</span> el sistema es incompatible."
  ],
  "c": 3,
  "ex": "<p><b>Tipo 1 · clasificar un sistema con parámetro <span class=\"tex\">k</span></b></p><p>Triangulamos. Primero dividimos <span class=\"tex\">F_1</span> por <span class=\"tex\">2</span>: <span class=\"tex\">x+y-kz=1</span>. Después <span class=\"tex\">F_2\\to F_2-F_1</span> y <span class=\"tex\">F_3\\to F_3-3F_1</span> dan <span class=\"tex\">y+(k+1)z=-1</span> y <span class=\"tex\">2y+(k^2+3k)z=k^2-3</span>. Por último <span class=\"tex\">F_3\\to F_3-2F_2</span>. Queda:</p>\n<div class=\"tex\">\\begin{cases} x+y-kz=1\\\\ y+(k+1)z=-1\\\\ (k-1)(k+2)\\,z=(k-1)(k+1)\\end{cases}</div>\n<p>(usamos <span class=\"tex\">k^2+k-2=(k-1)(k+2)</span> y <span class=\"tex\">k^2-1=(k-1)(k+1)</span>). Todo depende de la última ecuación:</p>\n<ul>\n<li><span class=\"tex\">k=1</span>: queda <span class=\"tex\">0\\cdot z=0</span>, siempre cierta. <span class=\"tex\">z</span> queda libre: <b>compatible indeterminado</b>.</li>\n<li><span class=\"tex\">k=-2</span>: queda <span class=\"tex\">0\\cdot z=3</span>, imposible: <b>incompatible</b>.</li>\n<li>cualquier otro <span class=\"tex\">k</span>: <span class=\"tex\">z=\\frac{k+1}{k+2}</span> y de ahí salen <span class=\"tex\">y</span> y <span class=\"tex\">x</span>: <b>compatible determinado</b>.</li>\n</ul><p>La correcta es la <b>(D)</b>: con <span class=\"tex\">k=-2</span> el sistema es incompatible.</p>\n<p>(A) es falsa: con <span class=\"tex\">k=2</span> es compatible determinado (<span class=\"tex\">(k-1)(k+2)=4\\neq0</span>). (B) es falsa: con <span class=\"tex\">k=1</span> es compatible <b>in</b>determinado, no determinado. (C) es falsa: con <span class=\"tex\">k=-1</span> queda <span class=\"tex\">-2z=0</span>, o sea <span class=\"tex\">z=0</span>, y el sistema es compatible determinado.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 8 · ej. 7</span>Considerá el sistema <span class=\"tex\">\\begin{cases}2x+2y-2kz=2\\\\ x+2y+z=0\\\\ 3x+5y+k^2z=k^2\\end{cases}</span> Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Si <span class=\"tex\">k=2</span> el sistema es compatible indeterminado .",
   "Si <span class=\"tex\">k=-1</span> el sistema es incompatible.",
   "Si <span class=\"tex\">k=1</span> el sistema es compatible indeterminado.",
   "Si <span class=\"tex\">k=-2</span> el sistema es compatible determinado."
  ],
  "c": 2,
  "ex": "<p><b>Tipo 1 · clasificar un sistema con parámetro <span class=\"tex\">k</span></b></p><p>Triangulamos. Primero dividimos <span class=\"tex\">F_1</span> por <span class=\"tex\">2</span>: <span class=\"tex\">x+y-kz=1</span>. Después <span class=\"tex\">F_2\\to F_2-F_1</span> y <span class=\"tex\">F_3\\to F_3-3F_1</span> dan <span class=\"tex\">y+(k+1)z=-1</span> y <span class=\"tex\">2y+(k^2+3k)z=k^2-3</span>. Por último <span class=\"tex\">F_3\\to F_3-2F_2</span>. Queda:</p>\n<div class=\"tex\">\\begin{cases} x+y-kz=1\\\\ y+(k+1)z=-1\\\\ (k-1)(k+2)\\,z=(k-1)(k+1)\\end{cases}</div>\n<p>(usamos <span class=\"tex\">k^2+k-2=(k-1)(k+2)</span> y <span class=\"tex\">k^2-1=(k-1)(k+1)</span>). Todo depende de la última ecuación:</p>\n<ul>\n<li><span class=\"tex\">k=1</span>: queda <span class=\"tex\">0\\cdot z=0</span>, siempre cierta. <span class=\"tex\">z</span> queda libre: <b>compatible indeterminado</b>.</li>\n<li><span class=\"tex\">k=-2</span>: queda <span class=\"tex\">0\\cdot z=3</span>, imposible: <b>incompatible</b>.</li>\n<li>cualquier otro <span class=\"tex\">k</span>: <span class=\"tex\">z=\\frac{k+1}{k+2}</span> y de ahí salen <span class=\"tex\">y</span> y <span class=\"tex\">x</span>: <b>compatible determinado</b>.</li>\n</ul><p>La correcta es la <b>(C)</b>: con <span class=\"tex\">k=1</span> el sistema es compatible indeterminado.</p>\n<p>(A) es falsa: con <span class=\"tex\">k=2</span> es compatible determinado. (B) es falsa: con <span class=\"tex\">k=-1</span> queda <span class=\"tex\">-2z=0</span> y es compatible determinado, no incompatible. (D) es falsa: con <span class=\"tex\">k=-2</span> es incompatible, no determinado.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 9 · ej. 2</span>Considerá el sistema lineal <span class=\"tex\">S=\\begin{cases} x+2y-3z=a \\\\ 3x-y+2z=b \\\\ x-5y+8z=c \\end{cases}</span>. Elegí la única opción que muestra las condiciones que deben cumplir <span class=\"tex\">a,b,c\\in\\mathbb{R}</span> para que el sistema tenga solución. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">2a=b-c</span>",
   "<span class=\"tex\">2a-b+c\\neq 0</span>",
   "<span class=\"tex\">2a-2b+c=0</span>",
   "<span class=\"tex\">2a-b=c</span>"
  ],
  "c": 0,
  "ex": "<p><b>Tipo 2 · condición de compatibilidad con <span class=\"tex\">a</span>, <span class=\"tex\">b</span>, <span class=\"tex\">c</span></b></p><p>Triangulamos la ampliada con <span class=\"tex\">a,b,c</span> a cuestas: <span class=\"tex\">F_2\\to F_2-3F_1</span> da <span class=\"tex\">-7y+11z=b-3a</span> y <span class=\"tex\">F_3\\to F_3-F_1</span> da <span class=\"tex\">-7y+11z=c-a</span>. Ahora <span class=\"tex\">F_3\\to F_3-F_2</span>:</p>\n<div class=\"tex\">\\begin{cases} x+2y-3z=a\\\\ -7y+11z=-3a+b\\\\ 0=2a-b+c\\end{cases}</div>\n<p>La última fila es <span class=\"tex\">0=(c-a)-(b-3a)=2a-b+c</span>. El sistema tiene solución justo cuando <span class=\"tex\">2a-b+c=0</span>.</p>\n<p>La correcta es la <b>(A)</b>: <span class=\"tex\">2a=b-c</span> equivale a <span class=\"tex\">2a-b+c=0</span>. (B) es falsa: pide <span class=\"tex\">2a-b+c\\neq0</span>, que es exactamente cuando el sistema es incompatible. (C) es falsa: <span class=\"tex\">2a-2b+c=0</span> es otra condición (le sobra un <span class=\"tex\">2</span> al <span class=\"tex\">b</span>). (D) es falsa: <span class=\"tex\">2a-b=c</span> equivale a <span class=\"tex\">2a-b-c=0</span>, con el signo de <span class=\"tex\">c</span> cambiado.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 12 · ej. 6</span>Considerá el sistema lineal <span class=\"tex\">S = \\begin{cases} 2x+4y-6z = a \\\\ -1x+5y-8z = b \\\\ -6x+2y-4z = c \\end{cases}</span>. Elegí la única opción que muestra las condiciones que deben cumplir <span class=\"tex\">a, b, c \\in \\mathbb{R}</span> para que el sistema tenga solución. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">2a = 2b + c</span>",
   "<span class=\"tex\">2a - 2b + c \\neq 0</span>",
   "<span class=\"tex\">2a - b + c = 0</span>",
   "<span class=\"tex\">2a = 2b - c</span>"
  ],
  "c": 3,
  "ex": "<p><b>Tipo 2 · condición de compatibilidad con <span class=\"tex\">a</span>, <span class=\"tex\">b</span>, <span class=\"tex\">c</span></b></p><p>Triangulamos la ampliada: <span class=\"tex\">F_2\\to F_2+\\tfrac12F_1</span> da <span class=\"tex\">7y-11z=\\tfrac12a+b</span> y <span class=\"tex\">F_3\\to F_3+3F_1</span> da <span class=\"tex\">14y-22z=3a+c</span>. Ahora <span class=\"tex\">F_3\\to F_3-2F_2</span>:</p>\n<div class=\"tex\">\\begin{cases} 2x+4y-6z=a\\\\ 7y-11z=\\tfrac12a+b\\\\ 0=2a-2b+c\\end{cases}</div>\n<p>(la última fila sale de <span class=\"tex\">3a+c-2\\left(\\tfrac12a+b\\right)=2a-2b+c</span>). El sistema tiene solución justo cuando <span class=\"tex\">2a-2b+c=0</span>.</p>\n<p>La correcta es la <b>(D)</b>: <span class=\"tex\">2a=2b-c</span> equivale a <span class=\"tex\">2a-2b+c=0</span>. (A) es falsa: <span class=\"tex\">2a=2b+c</span> equivale a <span class=\"tex\">2a-2b-c=0</span>, con el signo de <span class=\"tex\">c</span> cambiado. (B) es falsa: pide <span class=\"tex\">2a-2b+c\\neq0</span>, que es la condición de incompatibilidad. (C) es falsa: <span class=\"tex\">2a-b+c=0</span> no coincide (falta el <span class=\"tex\">2</span> en el <span class=\"tex\">b</span>).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 2 · ej. 1</span>Dado el sistema lineal <span class=\"tex\">S=\\begin{cases} -3x+4y-2z=-1 \\\\ 2x-6y-2z=4 \\end{cases}</span> al que se le agrega la ecuación <span class=\"tex\">ay+bz=0</span>, <span class=\"tex\">a,b\\in\\mathbb{R}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Si <span class=\"tex\">a=-5</span> y <span class=\"tex\">b=-5</span> el sistema <span class=\"tex\">S'</span> obtenido es compatible determinado.",
   "Si <span class=\"tex\">a=\\frac{5}{2}</span> y <span class=\"tex\">b=-\\frac{5}{2}</span> el sistema <span class=\"tex\">S'</span> obtenido es compatible indeterminado.",
   "Si <span class=\"tex\">a=-11</span> y <span class=\"tex\">b=11</span> el sistema <span class=\"tex\">S'</span> obtenido es incompatible.",
   "Si <span class=\"tex\">a=-\\frac{3}{2}</span> y <span class=\"tex\">b=-\\frac{3}{2}</span> el sistema <span class=\"tex\">S'</span> obtenido es incompatible."
  ],
  "c": 3,
  "ex": "<p><b>Tipo 3 · sistema con una ecuación agregada <span class=\"tex\">ay+bz=0</span></b></p><p>Primero resolvemos <span class=\"tex\">S</span>. De la segunda ecuación, <span class=\"tex\">x=3y+z+2</span>. En la primera: <span class=\"tex\">-3(3y+z+2)+4y-2z=-1</span>, o sea <span class=\"tex\">-5y-5z=5</span>, de donde <span class=\"tex\">y=-1-z</span> y <span class=\"tex\">x=-1-2z</span>. Las soluciones de <span class=\"tex\">S</span> son <span class=\"tex\">(x;y;z)=(-1-2z;\\,-1-z;\\,z)</span>, con <span class=\"tex\">z</span> libre.</p>\n<p>Ahora la ecuación agregada: <span class=\"tex\">ay+bz=0</span> se vuelve <span class=\"tex\">a(-1-z)+bz=0</span>, es decir <span class=\"tex\">(b-a)z=a</span>. Tres casos:</p>\n<ul><li><span class=\"tex\">a\\neq b</span>: <span class=\"tex\">z=\\frac{a}{b-a}</span>, una sola solución: <b>compatible determinado</b>.</li>\n<li><span class=\"tex\">a=b\\neq0</span>: queda <span class=\"tex\">0=a</span>, imposible: <b>incompatible</b>.</li>\n<li><span class=\"tex\">a=b=0</span>: queda <span class=\"tex\">0=0</span>: compatible indeterminado.</li></ul>\n<p>La correcta es la <b>(D)</b>: con <span class=\"tex\">a=b=-\\frac32</span> (iguales y no nulos) el sistema es incompatible. (A) es falsa: <span class=\"tex\">a=b=-5</span> da incompatible, no determinado. (B) es falsa: <span class=\"tex\">a=\\frac52\\neq b=-\\frac52</span> da compatible determinado, no indeterminado. (C) es falsa: <span class=\"tex\">a=-11\\neq b=11</span> da compatible determinado, no incompatible.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 1 · ej. 1</span>Dado el sistema lineal <span class=\"tex\">S=\\begin{cases}3x-4y+2z=1\\\\ x-3y-z=2\\end{cases}</span> al que se le agrega la ecuación <span class=\"tex\">ay+bz=0</span>, <span class=\"tex\">a,b\\in\\mathbb{R}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Si <span class=\"tex\">a=7</span> y <span class=\"tex\">b=7</span> el sistema <span class=\"tex\">S'</span> obtenido es compatible determinado.",
   "Si <span class=\"tex\">a=\\frac{3}{2}</span> y <span class=\"tex\">b=-\\frac{3}{2}</span> el sistema <span class=\"tex\">S'</span> obtenido es compatible indeterminado.",
   "Si <span class=\"tex\">a=-12</span> y <span class=\"tex\">b=-12</span> el sistema <span class=\"tex\">S'</span> obtenido es incompatible.",
   "Si <span class=\"tex\">a=-\\frac{5}{4}</span> y <span class=\"tex\">b=\\frac{5}{4}</span> el sistema <span class=\"tex\">S'</span> obtenido es incompatible."
  ],
  "c": 2,
  "ex": "<p><b>Tipo 3 · sistema con una ecuación agregada <span class=\"tex\">ay+bz=0</span></b></p><p>Primero resolvemos <span class=\"tex\">S</span>. De la segunda ecuación, <span class=\"tex\">x=3y+z+2</span>. En la primera: <span class=\"tex\">3(3y+z+2)-4y+2z=1</span>, o sea <span class=\"tex\">5y+5z=-5</span>, de donde <span class=\"tex\">y=-1-z</span> y <span class=\"tex\">x=-1-2z</span>. Las soluciones de <span class=\"tex\">S</span> son <span class=\"tex\">(x;y;z)=(-1-2z;\\,-1-z;\\,z)</span>, con <span class=\"tex\">z</span> libre.</p>\n<p>La ecuación agregada <span class=\"tex\">ay+bz=0</span> queda <span class=\"tex\">a(-1-z)+bz=0</span>, es decir <span class=\"tex\">(b-a)z=a</span>. Si <span class=\"tex\">a\\neq b</span> hay una única solución (compatible determinado); si <span class=\"tex\">a=b\\neq0</span> queda <span class=\"tex\">0=a</span> (incompatible); si <span class=\"tex\">a=b=0</span> queda <span class=\"tex\">0=0</span> (indeterminado).</p>\n<p>La correcta es la <b>(C)</b>: con <span class=\"tex\">a=b=-12</span> (iguales y no nulos) el sistema es incompatible. (A) es falsa: <span class=\"tex\">a=b=7</span> da incompatible, no determinado. (B) es falsa: <span class=\"tex\">a=\\frac32\\neq b=-\\frac32</span> da compatible determinado, no indeterminado. (D) es falsa: <span class=\"tex\">a=-\\frac54\\neq b=\\frac54</span> da compatible determinado, no incompatible.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 5 · ej. 1</span>El vector <span class=\"tex\">(m;n;m;0)</span> con <span class=\"tex\">m, n \\in \\mathbb{R}</span> es solución del siguiente sistema de ecuaciones lineales: <span class=\"tex\">\\begin{cases} 3x_1+x_2+x_3-2x_4 = 2 \\\\ -2x_1-x_2-3x_3+x_4 = -3 \\\\ x_1+x_2+3x_3 = 2 \\\\ x_3+x_4 = 1 \\end{cases}</span> Elegí la única opción que indica los valores reales de <span class=\"tex\">m</span> y de <span class=\"tex\">n</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">m=-2,\\ n=1</span>",
   "<span class=\"tex\">m=n=1</span>",
   "<span class=\"tex\">m=1,\\ n=-2</span>",
   "<span class=\"tex\">n=-2m</span> con <span class=\"tex\">m \\in \\mathbb{R}</span>"
  ],
  "c": 2,
  "ex": "<p><b>Tipo 4 · parámetros a partir de la solución</b></p><p>El vector <span class=\"tex\">(m;n;m;0)</span> es solución, o sea <span class=\"tex\">x_1=m</span>, <span class=\"tex\">x_2=n</span>, <span class=\"tex\">x_3=m</span>, <span class=\"tex\">x_4=0</span>. Lo reemplazamos en las ecuaciones más cortas.</p>\n<ul><li>Cuarta ecuación, <span class=\"tex\">x_3+x_4=1</span>: <span class=\"tex\">m+0=1</span>, entonces <span class=\"tex\">m=1</span>.</li>\n<li>Tercera, <span class=\"tex\">x_1+x_2+3x_3=2</span>: <span class=\"tex\">m+n+3m=2</span>, es decir <span class=\"tex\">4m+n=2</span>. Con <span class=\"tex\">m=1</span>: <span class=\"tex\">n=-2</span>.</li></ul>\n<p>Comprobamos con las otras dos: primera, <span class=\"tex\">3m+n+m-0=4m+n=2</span> (cumple); segunda, <span class=\"tex\">-2m-n-3m+0=-5m-n=-5+2=-3</span> (cumple).</p>\n<p>La correcta es la <b>(C)</b>: <span class=\"tex\">m=1</span>, <span class=\"tex\">n=-2</span>. (A) <span class=\"tex\">m=-2,\\ n=1</span> está cambiada: no cumple <span class=\"tex\">x_3+x_4=1</span> (daría <span class=\"tex\">-2</span>). (B) <span class=\"tex\">m=n=1</span> cumple la cuarta ecuación pero no la tercera: <span class=\"tex\">4+1=5\\neq2</span>. (D) <span class=\"tex\">n=-2m</span> para cualquier <span class=\"tex\">m</span> es falsa: la cuarta ecuación obliga a <span class=\"tex\">m=1</span>, no hay libertad.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 1</span><span class=\"tex\">(b;a;a;-b)</span> es la solución del sistema <span class=\"tex\">\\begin{cases} -x_1+x_2+x_3+x_4=2 \\\\ 5x_1+2x_4=3 \\\\ -2x_1-4x_2+2x_3=-6 \\\\ 3x_1-x_2+3x_3+x_4=6 \\end{cases}</span> siendo <span class=\"tex\">a,b\\in\\mathbb{Z}</span>. Elegí la única opción que muestra los valores de <span class=\"tex\">a</span> y de <span class=\"tex\">b</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">a=2</span> y <span class=\"tex\">b=1</span>",
   "<span class=\"tex\">a=b=0</span>",
   "<span class=\"tex\">a=2</span> y <span class=\"tex\">b=2</span>",
   "<span class=\"tex\">a=2</span> y <span class=\"tex\">b=-1</span>"
  ],
  "c": 0,
  "ex": "<p><b>Tipo 4 · parámetros a partir de la solución</b></p><p>La solución es <span class=\"tex\">(x_1;x_2;x_3;x_4)=(b;a;a;-b)</span>. Reemplazamos en las ecuaciones donde quede una sola letra:</p>\n<ul><li>Segunda, <span class=\"tex\">5x_1+2x_4=3</span>: <span class=\"tex\">5b-2b=3</span>, o sea <span class=\"tex\">3b=3</span> y <span class=\"tex\">b=1</span>.</li>\n<li>Tercera, <span class=\"tex\">-2x_1-4x_2+2x_3=-6</span>: <span class=\"tex\">-2b-4a+2a=-6</span>, o sea <span class=\"tex\">-2b-2a=-6</span>. Con <span class=\"tex\">b=1</span>: <span class=\"tex\">a=2</span>.</li></ul>\n<p>Control con la primera: <span class=\"tex\">-b+a+a-b=-1+2+2-1=2</span> (cumple). La solución completa es <span class=\"tex\">(1;2;2;-1)</span>.</p>\n<p>La correcta es la <b>(A)</b>: <span class=\"tex\">a=2</span> y <span class=\"tex\">b=1</span>. (B) <span class=\"tex\">a=b=0</span> es falsa: la segunda ecuación daría <span class=\"tex\">0=3</span>. (C) <span class=\"tex\">a=2,\\ b=2</span> es falsa: la segunda daría <span class=\"tex\">3b=6\\neq3</span>. (D) <span class=\"tex\">a=2,\\ b=-1</span> es falsa: la segunda daría <span class=\"tex\">3b=-3\\neq3</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 1 · ej. 1</span><span class=\"tex\">(b;a;3b;-a)</span> es la solución del sistema <span class=\"tex\">\\begin{cases} -2x_1+3x_2+x_3+x_4=4 \\\\ -x_1+2x_2+x_3+3x_4=3 \\\\ x_1+x_4=1 \\\\ x_2+x_3+3x_4=4 \\end{cases}</span> siendo <span class=\"tex\">a,b\\in\\mathbb{Z}</span>. Elegí la única opción que muestra los valores de <span class=\"tex\">a</span> y de <span class=\"tex\">b</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">a=-1</span> y <span class=\"tex\">b=6</span>",
   "<span class=\"tex\">a=b=0</span>",
   "<span class=\"tex\">a=1</span> y <span class=\"tex\">b=2</span>",
   "<span class=\"tex\">a=2</span> y <span class=\"tex\">b=1</span>"
  ],
  "c": 2,
  "ex": "<p><b>Tipo 4 · parámetros a partir de la solución</b></p><p>La solución es <span class=\"tex\">(x_1;x_2;x_3;x_4)=(b;a;3b;-a)</span>. Reemplazamos en las ecuaciones más simples.</p>\n<ul><li>Tercera, <span class=\"tex\">x_1+x_4=1</span>: <span class=\"tex\">b-a=1</span>.</li>\n<li>Primera, <span class=\"tex\">-2x_1+3x_2+x_3+x_4=4</span>: <span class=\"tex\">-2b+3a+3b-a=4</span>, o sea <span class=\"tex\">b+2a=4</span>.</li></ul>\n<p>De la primera relación <span class=\"tex\">b=a+1</span>; reemplazando, <span class=\"tex\">3a+1=4</span>, entonces <span class=\"tex\">a=1</span> y <span class=\"tex\">b=2</span>. Controles: segunda, <span class=\"tex\">-b+2a+3b-3a=2b-a=4-1=3</span> (cumple); cuarta, <span class=\"tex\">x_2+x_3+3x_4=a+3b-3a=3b-2a=6-2=4</span> (cumple). La solución es <span class=\"tex\">(2;1;6;-1)</span>.</p>\n<p>La correcta es la <b>(C)</b>: <span class=\"tex\">a=1</span> y <span class=\"tex\">b=2</span>. (A) <span class=\"tex\">a=-1,\\ b=6</span> es falsa: <span class=\"tex\">b-a=7\\neq1</span>. (B) <span class=\"tex\">a=b=0</span> es falsa: la tercera daría <span class=\"tex\">0=1</span>. (D) <span class=\"tex\">a=2,\\ b=1</span> es falsa: <span class=\"tex\">b-a=-1\\neq1</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 3 · ej. 5</span>Elegí la única opción que muestra el conjunto solución del siguiente sistema no homogéneo: <span class=\"tex\">\\begin{cases} x_1+x_2+3x_3-2x_4 = 3 \\\\ -3x_1+3x_3-3x_4 = -3 \\\\ 3x_1+x_2+5x_3-4x_4 = 2 \\end{cases}</span> <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\{(0;-1;1;1)\\}</span>",
   "<span class=\"tex\">\\{(0;-1;1;1)+\\alpha\\left(\\frac{1}{4};5;-\\frac{3}{4};0\\right),\\ \\alpha \\in \\mathbb{R}\\}</span>",
   "<span class=\"tex\">\\left\\{\\left(\\frac{1}{4};5;-\\frac{3}{4};0\\right)\\right\\}</span>",
   "<span class=\"tex\">\\left\\{\\left(\\frac{1}{4};5;-\\frac{3}{4};0\\right)+\\alpha(0;-1;1;1),\\ \\alpha \\in \\mathbb{R}\\right\\}</span>"
  ],
  "c": 3,
  "ex": "<p><b>Tipo 5 · conjunto solución con una variable libre</b></p><p>Triangulamos la ampliada: <span class=\"tex\">F_2\\to F_2+3F_1</span> y <span class=\"tex\">F_3\\to F_3-3F_1</span>, y después <span class=\"tex\">F_3\\to F_3+\\tfrac23F_2</span>:</p>\n<div class=\"tex\">\\left(\\begin{array}{cccc|c} 1&amp;1&amp;3&amp;-2&amp;3\\\\ -3&amp;0&amp;3&amp;-3&amp;-3\\\\ 3&amp;1&amp;5&amp;-4&amp;2\\end{array}\\right)\\to\\left(\\begin{array}{cccc|c} 1&amp;1&amp;3&amp;-2&amp;3\\\\ 0&amp;3&amp;12&amp;-9&amp;6\\\\ 0&amp;-2&amp;-4&amp;2&amp;-7\\end{array}\\right)\\to\\left(\\begin{array}{cccc|c} 1&amp;1&amp;3&amp;-2&amp;3\\\\ 0&amp;3&amp;12&amp;-9&amp;6\\\\ 0&amp;0&amp;4&amp;-4&amp;-3\\end{array}\\right)</div>\n<p>Hay 3 pivotes y 4 incógnitas: queda <span class=\"tex\">x_4</span> libre. De abajo hacia arriba: <span class=\"tex\">4x_3-4x_4=-3</span> da <span class=\"tex\">x_3=x_4-\\tfrac34</span>. De <span class=\"tex\">3x_2+12x_3-9x_4=6</span>: <span class=\"tex\">x_2=2-4x_3+3x_4=5-x_4</span>. De la primera: <span class=\"tex\">x_1=3-x_2-3x_3+2x_4=\\tfrac14</span>. Entonces</p>\n<div class=\"tex\">(x_1;x_2;x_3;x_4)=\\left(\\tfrac14;\\,5;\\,-\\tfrac34;\\,0\\right)+x_4\\,(0;-1;1;1).</div>\n<p>La correcta es la <b>(D)</b>. Comprobación: el vector <span class=\"tex\">\\left(\\frac14;5;-\\frac34;0\\right)</span> verifica las tres ecuaciones originales (<span class=\"tex\">3</span>, <span class=\"tex\">-3</span> y <span class=\"tex\">2</span>) y el vector <span class=\"tex\">(0;-1;1;1)</span> verifica las homogéneas (<span class=\"tex\">-1+3-2=0</span>, <span class=\"tex\">3-3=0</span>, <span class=\"tex\">-1+5-4=0</span>).</p>\n<p>(A) es falsa: un único vector no puede ser el conjunto solución, hay una variable libre; además <span class=\"tex\">(0;-1;1;1)</span> no cumple la primera ecuación (<span class=\"tex\">-1+3-2=0\\neq3</span>). (B) es falsa: toma como \"particular\" a <span class=\"tex\">(0;-1;1;1)</span>, que es la solución del sistema homogéneo, no del sistema dado. (C) es falsa: <span class=\"tex\">\\left(\\frac14;5;-\\frac34;0\\right)</span> es una solución, pero no son todas.</p>"
 }
]);

registerExercises('algebra-segundo-parcial', '3', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 1</span>Considerá las matrices <span class=\"tex\">A=\\begin{pmatrix} 0 &amp; 9 &amp; -2 &amp; 5 \\\\ 0 &amp; 0 &amp; 1 &amp; 4 \\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix} 0 &amp; -2 &amp; 3 &amp; -2 \\\\ 1 &amp; 6 &amp; 0 &amp; 6 \\\\ -3 &amp; 3 &amp; 1 &amp; 3 \\\\ -1 &amp; -4 &amp; 0 &amp; -4 \\end{pmatrix}</span>, <span class=\"tex\">C=\\begin{pmatrix} 5 &amp; -7 &amp; 1 \\\\ 1 &amp; 1 &amp; -1 \\\\ -6 &amp; 6 &amp; 0 \\end{pmatrix}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Solo las matrices A y C son invertibles.",
   "La matriz C es la única invertible.",
   "Todas son invertibles.",
   "Ninguna de ellas es invertible."
  ],
  "c": 3,
  "ex": "<p><b>Matrices, tipo 1 · invertibilidad de tres matrices</b></p><p>Una matriz es inversible sólo si es cuadrada y su determinante no es cero. Revisamos las tres:</p>\n<ul><li><span class=\"tex\">A</span> tiene <span class=\"tex\">2</span> filas y <span class=\"tex\">4</span> columnas: <b>no es cuadrada</b>, no tiene inversa.</li>\n<li><span class=\"tex\">B</span> es de <span class=\"tex\">4\\times4</span> y tiene la segunda y la cuarta columna (las dos son <span class=\"tex\">(-2;6;3;-4)</span>): dos columnas iguales hacen <span class=\"tex\">\\det(B)=0</span>, no es inversible.</li>\n<li><span class=\"tex\">C</span> es de <span class=\"tex\">3\\times3</span> y cumple <span class=\"tex\">\\text{col}_1+\\text{col}_2=(-2;2;0)=-2\\,\\text{col}_3</span>: sus filas (o columnas) son linealmente dependientes y <span class=\"tex\">\\det(C)=0</span>. No es inversible.</li></ul>\n<p>Ninguna de las tres es inversible. La correcta es la <b>(D)</b>.</p><p>(A) es falsa porque <span class=\"tex\">A</span> no es cuadrada, así que no puede ser inversible. (B) es falsa: <span class=\"tex\">C</span> tampoco es inversible, tiene determinante cero. (C) es falsa: ni <span class=\"tex\">A</span> ni <span class=\"tex\">B</span> ni <span class=\"tex\">C</span> lo son.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 5 · ej. 1</span>Considerá las matrices <span class=\"tex\">A=\\begin{pmatrix} 0 &amp; -3 &amp; 5 &amp; 1 \\\\ 0 &amp; 0 &amp; -8 &amp; 1 \\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix} 0 &amp; 2 &amp; 3 &amp; 2 \\\\ 1 &amp; -5 &amp; 0 &amp; -5 \\\\ -3 &amp; 1 &amp; 1 &amp; 1 \\\\ 6 &amp; 4 &amp; 0 &amp; 4 \\end{pmatrix}</span>, <span class=\"tex\">C=\\begin{pmatrix} -1 &amp; -1 &amp; 1 \\\\ 5 &amp; -7 &amp; 1 \\\\ 6 &amp; -6 &amp; 0 \\end{pmatrix}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Ninguna de ellas es invertible.",
   "Todas son invertibles.",
   "La matriz C es la única invertible.",
   "Solo las matrices A y C son invertibles"
  ],
  "c": 0,
  "ex": "<p><b>Matrices, tipo 1 · invertibilidad de tres matrices</b></p><p>Una matriz es inversible sólo si es cuadrada y su determinante no es cero. Revisamos las tres:</p>\n<ul><li><span class=\"tex\">A</span> tiene <span class=\"tex\">2</span> filas y <span class=\"tex\">4</span> columnas: <b>no es cuadrada</b>, no tiene inversa.</li>\n<li><span class=\"tex\">B</span> es de <span class=\"tex\">4\\times4</span> y tiene la segunda y la cuarta columna (las dos son <span class=\"tex\">(2;-5;1;4)</span>): dos columnas iguales hacen <span class=\"tex\">\\det(B)=0</span>, no es inversible.</li>\n<li><span class=\"tex\">C</span> es de <span class=\"tex\">3\\times3</span> y cumple <span class=\"tex\">F_1=F_2-F_3</span> (es <span class=\"tex\">(5-6;\\,-7+6;\\,1-0)=(-1;-1;1)</span>): sus filas (o columnas) son linealmente dependientes y <span class=\"tex\">\\det(C)=0</span>. No es inversible.</li></ul>\n<p>Ninguna de las tres es inversible. La correcta es la <b>(A)</b>.</p><p>(B) es falsa: <span class=\"tex\">A</span> no es cuadrada, no puede ser inversible. (C) es falsa: <span class=\"tex\">C</span> tiene determinante cero. (D) es falsa: <span class=\"tex\">A</span> no es cuadrada y <span class=\"tex\">C</span> tiene <span class=\"tex\">\\det(C)=0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 7 · ej. 6</span>Considerá las matrices <span class=\"tex\">A=\\begin{pmatrix}0&amp;-3&amp;5&amp;1\\\\0&amp;0&amp;-8&amp;1\\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix}0&amp;2&amp;3&amp;2\\\\1&amp;-5&amp;0&amp;-5\\\\-3&amp;1&amp;1&amp;1\\\\6&amp;4&amp;0&amp;4\\end{pmatrix}</span>, <span class=\"tex\">C=\\begin{pmatrix}-1&amp;-1&amp;1\\\\5&amp;-7&amp;1\\\\6&amp;-6&amp;0\\end{pmatrix}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Ninguna de ellas es invertible.",
   "Todas son invertibles.",
   "La matriz <span class=\"tex\">C</span> es la única invertible.",
   "Solo las matrices <span class=\"tex\">A</span> y <span class=\"tex\">C</span> son invertibles"
  ],
  "c": 0,
  "ex": "<p><b>Matrices, tipo 1 · invertibilidad de tres matrices</b></p><p>Una matriz es inversible sólo si es cuadrada y su determinante no es cero. Revisamos las tres:</p>\n<ul><li><span class=\"tex\">A</span> tiene <span class=\"tex\">2</span> filas y <span class=\"tex\">4</span> columnas: <b>no es cuadrada</b>, no tiene inversa.</li>\n<li><span class=\"tex\">B</span> es de <span class=\"tex\">4\\times4</span> y tiene la segunda y la cuarta columna (las dos son <span class=\"tex\">(2;-5;1;4)</span>): dos columnas iguales hacen <span class=\"tex\">\\det(B)=0</span>, no es inversible.</li>\n<li><span class=\"tex\">C</span> es de <span class=\"tex\">3\\times3</span> y cumple <span class=\"tex\">F_1=F_2-F_3</span> (es <span class=\"tex\">(5-6;\\,-7+6;\\,1-0)=(-1;-1;1)</span>): sus filas (o columnas) son linealmente dependientes y <span class=\"tex\">\\det(C)=0</span>. No es inversible.</li></ul>\n<p>Ninguna de las tres es inversible. La correcta es la <b>(A)</b>.</p><p>(B) es falsa: <span class=\"tex\">A</span> no es cuadrada, no puede ser inversible. (C) es falsa: <span class=\"tex\">C</span> tiene determinante cero. (D) es falsa: <span class=\"tex\">A</span> no es cuadrada y <span class=\"tex\">C</span> tiene <span class=\"tex\">\\det(C)=0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 8 · ej. 6</span>Considerá las matrices <span class=\"tex\">A=\\begin{pmatrix}0&amp;9&amp;-2&amp;5\\\\0&amp;0&amp;1&amp;4\\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix}0&amp;-2&amp;3&amp;-2\\\\1&amp;6&amp;0&amp;6\\\\-3&amp;3&amp;1&amp;3\\\\-1&amp;-4&amp;0&amp;-4\\end{pmatrix}</span>, <span class=\"tex\">C=\\begin{pmatrix}5&amp;-7&amp;1\\\\1&amp;1&amp;-1\\\\-6&amp;6&amp;0\\end{pmatrix}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Solo las matrices <span class=\"tex\">A</span> y <span class=\"tex\">C</span> son invertibles.",
   "La matriz <span class=\"tex\">C</span> es la única invertible.",
   "Todas son invertibles.",
   "Ninguna de ellas es invertible."
  ],
  "c": 3,
  "ex": "<p><b>Matrices, tipo 1 · invertibilidad de tres matrices</b></p><p>Una matriz es inversible sólo si es cuadrada y su determinante no es cero. Revisamos las tres:</p>\n<ul><li><span class=\"tex\">A</span> tiene <span class=\"tex\">2</span> filas y <span class=\"tex\">4</span> columnas: <b>no es cuadrada</b>, no tiene inversa.</li>\n<li><span class=\"tex\">B</span> es de <span class=\"tex\">4\\times4</span> y tiene la segunda y la cuarta columna (las dos son <span class=\"tex\">(-2;6;3;-4)</span>): dos columnas iguales hacen <span class=\"tex\">\\det(B)=0</span>, no es inversible.</li>\n<li><span class=\"tex\">C</span> es de <span class=\"tex\">3\\times3</span> y cumple <span class=\"tex\">\\text{col}_1+\\text{col}_2=(-2;2;0)=-2\\,\\text{col}_3</span>: sus filas (o columnas) son linealmente dependientes y <span class=\"tex\">\\det(C)=0</span>. No es inversible.</li></ul>\n<p>Ninguna de las tres es inversible. La correcta es la <b>(D)</b>.</p><p>(A) es falsa porque <span class=\"tex\">A</span> no es cuadrada, así que no puede ser inversible. (B) es falsa: <span class=\"tex\">C</span> tampoco es inversible, tiene determinante cero. (C) es falsa: ni <span class=\"tex\">A</span> ni <span class=\"tex\">B</span> ni <span class=\"tex\">C</span> lo son.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 9 · ej. 1</span>Considerá las matrices: <span class=\"tex\">A=\\begin{pmatrix} -1 &amp; -1 &amp; 1 \\\\ 5 &amp; -7 &amp; 1 \\\\ 6 &amp; -6 &amp; 0 \\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix} 1 &amp; 2 &amp; 3 &amp; 2 \\\\ 1 &amp; -5 &amp; 1 &amp; -5 \\\\ -2 &amp; -11 &amp; -8 &amp; -11 \\end{pmatrix}</span>, <span class=\"tex\">C=\\begin{pmatrix} 0 &amp; 0 &amp; 8 \\\\ 0 &amp; 7 &amp; \\frac{1}{2} \\\\ -10 &amp; \\frac{2}{5} &amp; 5 \\end{pmatrix}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Todas poseen distinto rango.",
   "<span class=\"tex\">rg(A)=rg(B)=2</span>.",
   "Todas poseen el mismo rango.",
   "<span class=\"tex\">rg(B)=rg(C)=3</span>"
  ],
  "c": 1,
  "ex": "<p><b>Matrices, tipo 2 · rango de tres matrices</b></p><ul><li><span class=\"tex\">A=\\begin{pmatrix}-1&amp;-1&amp;1\\\\5&amp;-7&amp;1\\\\6&amp;-6&amp;0\\end{pmatrix}</span>: la primera fila es <span class=\"tex\">F_2-F_3=(5-6;\\,-7+6;\\,1-0)=(-1;-1;1)</span>, o sea depende de las otras dos. <span class=\"tex\">F_2</span> y <span class=\"tex\">F_3</span> no son proporcionales, así que <span class=\"tex\">\\operatorname{rg}(A)=2</span>.</li>\n<li><span class=\"tex\">B</span> (de <span class=\"tex\">3\\times4</span>): la cuarta columna es igual a la segunda, la sacamos y triangulamos <span class=\"tex\">\\begin{pmatrix}1&amp;2&amp;3\\\\1&amp;-5&amp;1\\\\-2&amp;-11&amp;-8\\end{pmatrix}</span>. Con <span class=\"tex\">F_2-F_1</span> y <span class=\"tex\">F_3+2F_1</span> queda <span class=\"tex\">(0;-7;-2)</span> en las dos filas; restándolas, una fila de ceros. <span class=\"tex\">\\operatorname{rg}(B)=2</span>.</li>\n<li><span class=\"tex\">C=\\begin{pmatrix}0&amp;0&amp;8\\\\0&amp;7&amp;\\frac12\\\\-10&amp;\\frac25&amp;5\\end{pmatrix}</span>: ordenando las filas al revés queda escalonada con pivotes <span class=\"tex\">-10</span>, <span class=\"tex\">7</span> y <span class=\"tex\">8</span>, todos distintos de cero. <span class=\"tex\">\\operatorname{rg}(C)=3</span>.</li></ul>\n<p>Los rangos son <span class=\"tex\">2</span>, <span class=\"tex\">2</span> y <span class=\"tex\">3</span>. La correcta es la <b>(B)</b>: <span class=\"tex\">\\operatorname{rg}(A)=\\operatorname{rg}(B)=2</span>. (A) es falsa: <span class=\"tex\">A</span> y <span class=\"tex\">B</span> tienen el mismo rango. (C) es falsa: <span class=\"tex\">C</span> tiene rango <span class=\"tex\">3</span> y las otras dos <span class=\"tex\">2</span>. (D) es falsa: dice <span class=\"tex\">\\operatorname{rg}(B)=3</span>, y <span class=\"tex\">B</span> tiene rango <span class=\"tex\">2</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 12 · ej. 5</span>Considerá las matrices <span class=\"tex\">A = \\begin{pmatrix} 0 &amp; 0 &amp; -10 \\\\ 0 &amp; 5 &amp; \\frac{1}{4} \\\\ -3 &amp; \\frac{4}{5} &amp; -6 \\end{pmatrix}</span>, <span class=\"tex\">B = \\begin{pmatrix} 1 &amp; 2 &amp; 3 &amp; 2 \\\\ 1 &amp; -5 &amp; 1 &amp; -5 \\\\ -2 &amp; -11 &amp; -8 &amp; -11 \\end{pmatrix}</span>, <span class=\"tex\">C = \\begin{pmatrix} -2 &amp; -2 &amp; 2 \\\\ 4 &amp; -8 &amp; 2 \\\\ 6 &amp; -6 &amp; 0 \\end{pmatrix}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Todas poseen el mismo rango.",
   "<span class=\"tex\">rg(A) = rg(B) = 3</span>.",
   "Todas poseen distinto rango.",
   "<span class=\"tex\">rg(B) = rg(C) = 2</span>"
  ],
  "c": 3,
  "ex": "<p><b>Matrices, tipo 2 · rango de tres matrices</b></p><ul><li><span class=\"tex\">A=\\begin{pmatrix}0&amp;0&amp;-10\\\\0&amp;5&amp;\\frac14\\\\-3&amp;\\frac45&amp;-6\\end{pmatrix}</span>: invirtiendo el orden de las filas queda escalonada con pivotes <span class=\"tex\">-3</span>, <span class=\"tex\">5</span> y <span class=\"tex\">-10</span>. <span class=\"tex\">\\operatorname{rg}(A)=3</span>.</li>\n<li><span class=\"tex\">B</span> (de <span class=\"tex\">3\\times4</span>): la cuarta columna es igual a la segunda; triangulando <span class=\"tex\">\\begin{pmatrix}1&amp;2&amp;3\\\\1&amp;-5&amp;1\\\\-2&amp;-11&amp;-8\\end{pmatrix}</span> con <span class=\"tex\">F_2-F_1</span> y <span class=\"tex\">F_3+2F_1</span> las dos filas quedan en <span class=\"tex\">(0;-7;-2)</span>, y una de ellas se anula. <span class=\"tex\">\\operatorname{rg}(B)=2</span>.</li>\n<li><span class=\"tex\">C=\\begin{pmatrix}-2&amp;-2&amp;2\\\\4&amp;-8&amp;2\\\\6&amp;-6&amp;0\\end{pmatrix}</span>: <span class=\"tex\">F_2-F_3=(4-6;\\,-8+6;\\,2-0)=(-2;-2;2)=F_1</span>. Depende de las otras dos, que no son proporcionales: <span class=\"tex\">\\operatorname{rg}(C)=2</span>.</li></ul>\n<p>Los rangos son <span class=\"tex\">3</span>, <span class=\"tex\">2</span> y <span class=\"tex\">2</span>. La correcta es la <b>(D)</b>: <span class=\"tex\">\\operatorname{rg}(B)=\\operatorname{rg}(C)=2</span>. (A) es falsa: los rangos no coinciden. (B) es falsa: dice <span class=\"tex\">\\operatorname{rg}(B)=3</span> y es <span class=\"tex\">2</span>. (C) es falsa: <span class=\"tex\">B</span> y <span class=\"tex\">C</span> tienen el mismo rango, no todos son distintos.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 2</span><span class=\"tex\">D</span> es la matriz que se obtiene como <span class=\"tex\">D=B\\cdot C^{-1}+3\\cdot A^t</span> siendo <span class=\"tex\">A,B,C</span> las matrices: <span class=\"tex\">A=\\begin{pmatrix} 1 &amp; -1 \\\\ 0 &amp; 3 \\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix} -1 &amp; 4 \\\\ 2 &amp; 0 \\end{pmatrix}</span>, <span class=\"tex\">C=\\begin{pmatrix} 2 &amp; 1 \\\\ 3 &amp; 2 \\end{pmatrix}</span>. Elegí la única opción que muestra los coeficientes de la matriz <span class=\"tex\">D</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">D=\\begin{pmatrix} 3 &amp; 0 \\\\ -3 &amp; 9 \\end{pmatrix}</span>",
   "<span class=\"tex\">D=\\begin{pmatrix} -14 &amp; 9 \\\\ 4 &amp; -2 \\end{pmatrix}</span>",
   "<span class=\"tex\">D=\\begin{pmatrix} -11 &amp; 9 \\\\ 1 &amp; 7 \\end{pmatrix}</span>",
   "<span class=\"tex\">D=\\begin{pmatrix} 5 &amp; 2 \\\\ -4 &amp; -2 \\end{pmatrix}</span>"
  ],
  "c": 2,
  "ex": "<p><b>Matrices, tipo 3 · operaciones con inversa y traspuesta</b></p><p>Calculamos cada pieza de <span class=\"tex\">D=B\\cdot C^{-1}+3A^t</span>.</p>\n<ul><li><span class=\"tex\">\\det(C)=2\\cdot2-1\\cdot3=1</span>, entonces <span class=\"tex\">C^{-1}=\\frac11\\begin{pmatrix}2&amp;-1\\\\-3&amp;2\\end{pmatrix}=\\begin{pmatrix}2&amp;-1\\\\-3&amp;2\\end{pmatrix}</span>.</li>\n<li><span class=\"tex\">B\\cdot C^{-1}=\\begin{pmatrix}-1&amp;4\\\\2&amp;0\\end{pmatrix}\\begin{pmatrix}2&amp;-1\\\\-3&amp;2\\end{pmatrix}=\\begin{pmatrix}-2-12&amp;1+8\\\\4+0&amp;-2+0\\end{pmatrix}=\\begin{pmatrix}-14&amp;9\\\\4&amp;-2\\end{pmatrix}</span>.</li>\n<li><span class=\"tex\">A^t=\\begin{pmatrix}1&amp;0\\\\-1&amp;3\\end{pmatrix}</span>, entonces <span class=\"tex\">3A^t=\\begin{pmatrix}3&amp;0\\\\-3&amp;9\\end{pmatrix}</span>.</li></ul>\n<p>Sumando: <span class=\"tex\">D=\\begin{pmatrix}-14+3&amp;9+0\\\\4-3&amp;-2+9\\end{pmatrix}=\\begin{pmatrix}-11&amp;9\\\\1&amp;7\\end{pmatrix}</span>.</p>\n<p>La correcta es la <b>(C)</b>. (A) es falsa: es sólo <span class=\"tex\">3A^t</span>, falta sumar <span class=\"tex\">B\\cdot C^{-1}</span>. (B) es falsa: es sólo <span class=\"tex\">B\\cdot C^{-1}</span>, falta sumar <span class=\"tex\">3A^t</span>. (D) es falsa: no coincide con la suma (por ejemplo, la entrada <span class=\"tex\">(1,1)</span> tendría que ser <span class=\"tex\">-11</span>).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 1 · ej. 2</span><span class=\"tex\">D</span> es la matriz que se obtiene como <span class=\"tex\">D=2\\cdot A^t+B\\cdot C^{-1}</span> siendo <span class=\"tex\">A,B,C</span> las matrices: <span class=\"tex\">A=\\begin{pmatrix} -2 &amp; 3 \\\\ 1 &amp; 0 \\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix} 5 &amp; 2 \\\\ 1 &amp; -1 \\end{pmatrix}</span>, <span class=\"tex\">C=\\begin{pmatrix} 1 &amp; -2 \\\\ 1 &amp; -1 \\end{pmatrix}</span>. Elegí la única opción que muestra los coeficientes de la matriz <span class=\"tex\">D</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">D=\\begin{pmatrix} 1 &amp; 1 \\\\ 4 &amp; -4 \\end{pmatrix}</span>",
   "<span class=\"tex\">D=\\begin{pmatrix} -4 &amp; 6 \\\\ 2 &amp; 0 \\end{pmatrix}</span>",
   "<span class=\"tex\">D=\\begin{pmatrix} -7 &amp; 12 \\\\ 0 &amp; 1 \\end{pmatrix}</span>",
   "<span class=\"tex\">D=\\begin{pmatrix} -11 &amp; 14 \\\\ 6 &amp; 1 \\end{pmatrix}</span>"
  ],
  "c": 3,
  "ex": "<p><b>Matrices, tipo 3 · operaciones con inversa y traspuesta</b></p><p>Calculamos cada pieza de <span class=\"tex\">D=2A^t+B\\cdot C^{-1}</span>.</p>\n<ul><li><span class=\"tex\">\\det(C)=1\\cdot(-1)-(-2)\\cdot1=1</span>, entonces <span class=\"tex\">C^{-1}=\\begin{pmatrix}-1&amp;2\\\\-1&amp;1\\end{pmatrix}</span>.</li>\n<li><span class=\"tex\">B\\cdot C^{-1}=\\begin{pmatrix}5&amp;2\\\\1&amp;-1\\end{pmatrix}\\begin{pmatrix}-1&amp;2\\\\-1&amp;1\\end{pmatrix}=\\begin{pmatrix}-5-2&amp;10+2\\\\-1+1&amp;2-1\\end{pmatrix}=\\begin{pmatrix}-7&amp;12\\\\0&amp;1\\end{pmatrix}</span>.</li>\n<li><span class=\"tex\">A^t=\\begin{pmatrix}-2&amp;1\\\\3&amp;0\\end{pmatrix}</span>, entonces <span class=\"tex\">2A^t=\\begin{pmatrix}-4&amp;2\\\\6&amp;0\\end{pmatrix}</span>.</li></ul>\n<p>Sumando: <span class=\"tex\">D=\\begin{pmatrix}-11&amp;14\\\\6&amp;1\\end{pmatrix}</span>.</p>\n<p>La correcta es la <b>(D)</b>. (A) es falsa: no coincide con la suma. (B) es falsa: es <span class=\"tex\">2A=\\begin{pmatrix}-4&amp;6\\\\2&amp;0\\end{pmatrix}</span>, es decir que no se trasponió <span class=\"tex\">A</span>, y además falta <span class=\"tex\">B\\cdot C^{-1}</span>. (C) es falsa: es sólo <span class=\"tex\">B\\cdot C^{-1}</span>, falta sumar <span class=\"tex\">2A^t</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 4 · ej. 6</span>Considerá las matrices: <span class=\"tex\">A=\\begin{pmatrix} k &amp; 1 &amp; m \\\\ k &amp; -1 &amp; 2 \\\\ 2 &amp; m &amp; -3 \\end{pmatrix}</span> ; <span class=\"tex\">B=\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}</span> y <span class=\"tex\">C=\\begin{pmatrix} 1 \\\\ -8 \\\\ -1 \\end{pmatrix}</span>. Elegí la opción que contiene los valores que <span class=\"tex\">k</span> y <span class=\"tex\">m</span> que satisfacen la ecuación <span class=\"tex\">A\\cdot B=C</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">k=-4,\\ m=-3</span>",
   "<span class=\"tex\">k=3,\\ m=4</span>",
   "<span class=\"tex\">k=-3,\\ m=-4</span>",
   "<span class=\"tex\">k=4,\\ m=3</span>"
  ],
  "c": 0,
  "ex": "<p><b>Matrices, tipo 4 · ecuación matricial con parámetros</b></p><p>Multiplicamos cada fila de <span class=\"tex\">A</span> por la columna <span class=\"tex\">B=(1;2;-1)</span>:</p>\n<div class=\"tex\">A\\cdot B=\\begin{pmatrix}k\\cdot1+1\\cdot2+m\\cdot(-1)\\\\ k\\cdot1+(-1)\\cdot2+2\\cdot(-1)\\\\ 2\\cdot1+m\\cdot2+(-3)(-1)\\end{pmatrix}=\\begin{pmatrix}k-m+2\\\\k-4\\\\2m+5\\end{pmatrix}=\\begin{pmatrix}1\\\\-8\\\\-1\\end{pmatrix}.</div>\n<p>De la segunda fila: <span class=\"tex\">k-4=-8</span>, entonces <span class=\"tex\">k=-4</span>. De la tercera: <span class=\"tex\">2m+5=-1</span>, entonces <span class=\"tex\">m=-3</span>. Comprobamos con la primera: <span class=\"tex\">-4-(-3)+2=1</span> (cumple).</p>\n<p>La correcta es la <b>(A)</b>: <span class=\"tex\">k=-4</span>, <span class=\"tex\">m=-3</span>. (B) <span class=\"tex\">k=3,\\ m=4</span> es falsa: <span class=\"tex\">k-4=-1\\neq-8</span>. (C) <span class=\"tex\">k=-3,\\ m=-4</span> es falsa: <span class=\"tex\">k-4=-7\\neq-8</span>. (D) <span class=\"tex\">k=4,\\ m=3</span> es falsa: <span class=\"tex\">k-4=0\\neq-8</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 3 · ej. 6</span>Considerá las matrices: <span class=\"tex\">A=\\begin{pmatrix} g &amp; 4 &amp; f \\\\ 2 &amp; g &amp; -1 \\\\ f &amp; -1 &amp; 3 \\end{pmatrix}</span> ; <span class=\"tex\">B=\\begin{pmatrix} -2 \\\\ 1 \\\\ -1 \\end{pmatrix}</span> y <span class=\"tex\">C=\\begin{pmatrix} -8 \\\\ 6 \\\\ 8 \\end{pmatrix}</span>. Elegí la opción que contiene los valores que <span class=\"tex\">g</span> y <span class=\"tex\">f</span> que satisfacen la ecuación <span class=\"tex\">A\\cdot B=C</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">g=-9,\\ f=6</span>",
   "<span class=\"tex\">g=-6,\\ f=9</span>",
   "<span class=\"tex\">g=9,\\ f=-6</span>",
   "<span class=\"tex\">g=6,\\ f=-9</span>"
  ],
  "c": 2,
  "ex": "<p><b>Matrices, tipo 4 · ecuación matricial con parámetros</b></p><p>Multiplicamos cada fila de <span class=\"tex\">A</span> por la columna <span class=\"tex\">B=(-2;1;-1)</span>:</p>\n<div class=\"tex\">A\\cdot B=\\begin{pmatrix}g\\cdot(-2)+4\\cdot1+f\\cdot(-1)\\\\ 2\\cdot(-2)+g\\cdot1+(-1)(-1)\\\\ f\\cdot(-2)+(-1)\\cdot1+3\\cdot(-1)\\end{pmatrix}=\\begin{pmatrix}-2g+4-f\\\\g-3\\\\-2f-4\\end{pmatrix}=\\begin{pmatrix}-8\\\\6\\\\8\\end{pmatrix}.</div>\n<p>De la segunda fila: <span class=\"tex\">g-3=6</span>, entonces <span class=\"tex\">g=9</span>. De la tercera: <span class=\"tex\">-2f-4=8</span>, entonces <span class=\"tex\">f=-6</span>. Comprobamos con la primera: <span class=\"tex\">-18+4+6=-8</span> (cumple).</p>\n<p>La correcta es la <b>(C)</b>: <span class=\"tex\">g=9</span>, <span class=\"tex\">f=-6</span>. (A) <span class=\"tex\">g=-9,\\ f=6</span> es falsa: <span class=\"tex\">g-3=-12\\neq6</span>. (B) <span class=\"tex\">g=-6,\\ f=9</span> es falsa: <span class=\"tex\">g-3=-9\\neq6</span>. (D) <span class=\"tex\">g=6,\\ f=-9</span> es falsa: <span class=\"tex\">g-3=3\\neq6</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 2 · ej. 2</span>Considerá las matrices <span class=\"tex\">A=\\begin{pmatrix} 1 &amp; a &amp; 1 \\\\ 2 &amp; -1 &amp; 3 \\\\ 4 &amp; -7 &amp; b \\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix} 12 &amp; -21 &amp; 3b \\\\ -6 &amp; 3 &amp; -9 \\\\ 1 &amp; a &amp; 1 \\end{pmatrix}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\det(A)=-\\frac{1}{9}\\cdot\\det(B)</span>",
   "<span class=\"tex\">\\det(A)=3\\cdot\\det(B)</span>",
   "<span class=\"tex\">\\det(B)-9\\cdot\\det(A)=0</span>",
   "<span class=\"tex\">27\\cdot\\det(A)-\\det(B)=0</span>"
  ],
  "c": 2,
  "ex": "<p><b>Determinantes, tipo 1 · propiedades al operar con las filas</b></p><p>Comparamos fila por fila. Las filas de <span class=\"tex\">B</span> son: <span class=\"tex\">F_1(B)=(12;-21;3b)=3\\cdot(4;-7;b)=3\\cdot F_3(A)</span>; <span class=\"tex\">F_2(B)=(-6;3;-9)=-3\\cdot(2;-1;3)=-3\\cdot F_2(A)</span>; <span class=\"tex\">F_3(B)=(1;a;1)=F_1(A)</span>.</p>\n<p>Entonces <span class=\"tex\">B</span> sale de <span class=\"tex\">A</span> <b>multiplicando una fila por <span class=\"tex\">3</span></b> (factor <span class=\"tex\">3</span>), <b>otra por <span class=\"tex\">-3</span></b> (factor <span class=\"tex\">-3</span>) e <b>intercambiando las filas <span class=\"tex\">1</span> y <span class=\"tex\">3</span></b> (factor <span class=\"tex\">-1</span>). Por lo tanto</p>\n<div class=\"tex\">\\det(B)=3\\cdot(-3)\\cdot(-1)\\cdot\\det(A)=9\\det(A).</div>\n<p>La correcta es la <b>(C)</b>: <span class=\"tex\">\\det(B)-9\\det(A)=0</span>. (A) es falsa: dice <span class=\"tex\">\\det(A)=-\\frac19\\det(B)</span>, o sea <span class=\"tex\">\\det(B)=-9\\det(A)</span>, con el signo al revés. (B) es falsa: dice <span class=\"tex\">\\det(A)=3\\det(B)</span>, no tiene relación con el factor <span class=\"tex\">9</span>. (D) es falsa: dice <span class=\"tex\">\\det(B)=27\\det(A)</span>, que ignora que sólo hay dos filas multiplicadas.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 1 · ej. 2</span>Considerá las matrices <span class=\"tex\">A=\\begin{pmatrix}1&amp;-2&amp;3\\\\ a&amp;1&amp;1\\\\ 5&amp;6&amp;b\\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix}-3&amp;6&amp;-9\\\\ 15&amp;18&amp;3b\\\\ a&amp;1&amp;1\\end{pmatrix}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\det(A)=3\\cdot\\det(B)</span>",
   "<span class=\"tex\">\\det(A)=-\\frac{1}{9}\\det(B)</span>",
   "<span class=\"tex\">3^3\\cdot\\det(A)+\\det(B)=0</span>",
   "<span class=\"tex\">9\\cdot\\det(A)-\\det(B)=0</span>"
  ],
  "c": 3,
  "ex": "<p><b>Determinantes, tipo 1 · propiedades al operar con las filas</b></p><p>Comparamos fila por fila. Las filas de <span class=\"tex\">B</span> son: <span class=\"tex\">F_1(B)=(-3;6;-9)=-3\\cdot(1;-2;3)=-3\\cdot F_1(A)</span>; <span class=\"tex\">F_2(B)=(15;18;3b)=3\\cdot(5;6;b)=3\\cdot F_3(A)</span>; <span class=\"tex\">F_3(B)=(a;1;1)=F_2(A)</span>.</p>\n<p>Entonces <span class=\"tex\">B</span> sale de <span class=\"tex\">A</span> <b>multiplicando una fila por <span class=\"tex\">-3</span></b>, <b>otra por <span class=\"tex\">3</span></b> e <b>intercambiando las filas <span class=\"tex\">2</span> y <span class=\"tex\">3</span></b> (factor <span class=\"tex\">-1</span>). Por lo tanto</p>\n<div class=\"tex\">\\det(B)=(-3)\\cdot3\\cdot(-1)\\cdot\\det(A)=9\\det(A).</div>\n<p>La correcta es la <b>(D)</b>: <span class=\"tex\">9\\det(A)-\\det(B)=0</span>. (A) es falsa: dice <span class=\"tex\">\\det(A)=3\\det(B)</span>, que no tiene nada que ver con el factor <span class=\"tex\">9</span>. (B) es falsa: dice <span class=\"tex\">\\det(A)=-\\frac19\\det(B)</span>, o sea <span class=\"tex\">\\det(B)=-9\\det(A)</span>, con el signo al revés. (C) es falsa: dice <span class=\"tex\">\\det(B)=-27\\det(A)</span>; el factor es <span class=\"tex\">9</span>, no <span class=\"tex\">-27</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 5 · ej. 2</span>Considerá la matriz de <span class=\"tex\">3 \\times 3</span>: <span class=\"tex\">M = \\begin{pmatrix} -r &amp; 0 &amp; 2 \\\\ 1 &amp; -1 &amp; 0 \\\\ -2 &amp; r^2 &amp; 0 \\end{pmatrix}</span>. Elegí la única opción que indica el/los valores de <span class=\"tex\">r</span> para el/los cual/es la matriz es inversible. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Para ningún valor real de <span class=\"tex\">r</span>",
   "<span class=\"tex\">r \\neq \\sqrt{2},\\ r \\neq -\\sqrt{2}</span>",
   "<span class=\"tex\">r \\in \\mathbb{R}</span>",
   "<span class=\"tex\">r = \\sqrt{2},\\ r = -\\sqrt{2}</span>"
  ],
  "c": 1,
  "ex": "<p><b>Determinantes, tipo 2 · inversible según un parámetro</b></p><p>Desarrollamos por la tercera columna, que tiene dos ceros: <span class=\"tex\">\\det(M)=2\\cdot(-1)^{1+3}\\begin{vmatrix}1&amp;-1\\\\-2&amp;r^2\\end{vmatrix}=2\\,(r^2-2)=2r^2-4</span>.</p>\n<p>La matriz es inversible cuando <span class=\"tex\">\\det(M)\\neq0</span>: <span class=\"tex\">2r^2-4\\neq0\\iff r^2\\neq2\\iff r\\neq\\sqrt2</span> y <span class=\"tex\">r\\neq-\\sqrt2</span>.</p>\n<p>La correcta es la <b>(B)</b>. (A) es falsa: hay valores de <span class=\"tex\">r</span> que dan determinante no nulo (por ejemplo <span class=\"tex\">r=0</span> da <span class=\"tex\">-4</span>). (C) es falsa: para <span class=\"tex\">r=\\pm\\sqrt2</span> el determinante es cero. (D) es falsa: dice justo lo contrario, esos son los valores donde la matriz <b>no</b> es inversible.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 4 · ej. 5</span>Considerá la matriz <span class=\"tex\">A=\\begin{pmatrix} 1 &amp; 1 &amp; 0 \\\\ -k &amp; 0 &amp; -2 \\\\ 2 &amp; k^2 &amp; 0 \\end{pmatrix}</span> con <span class=\"tex\">k\\in\\mathbb{R}</span>. Elegí la única opción que indica el/los valores de <span class=\"tex\">k</span> para el/los cual/es la matriz es inversible. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">|k|=\\sqrt{2}</span>",
   "<span class=\"tex\">k\\in\\mathbb{R}</span>",
   "<span class=\"tex\">|k|\\neq\\sqrt{2}</span>",
   "Para ningún valor <span class=\"tex\">k\\in\\mathbb{R}</span>"
  ],
  "c": 2,
  "ex": "<p><b>Determinantes, tipo 2 · inversible según un parámetro</b></p><p>Desarrollamos por la tercera columna: la única entrada no nula es <span class=\"tex\">-2</span>, en la posición <span class=\"tex\">(2,3)</span>, con signo <span class=\"tex\">(-1)^{2+3}=-1</span>. Entonces <span class=\"tex\">\\det(A)=(-2)\\cdot(-1)\\cdot\\begin{vmatrix}1&amp;1\\\\2&amp;k^2\\end{vmatrix}=2\\,(k^2-2)=2k^2-4</span>.</p>\n<p>La matriz es inversible cuando <span class=\"tex\">2k^2-4\\neq0\\iff k^2\\neq2\\iff|k|\\neq\\sqrt2</span>.</p>\n<p>La correcta es la <b>(C)</b>. (A) es falsa: <span class=\"tex\">|k|=\\sqrt2</span> son justo los valores donde <span class=\"tex\">\\det(A)=0</span>, o sea donde <b>no</b> es inversible. (B) es falsa: para <span class=\"tex\">k=\\pm\\sqrt2</span> no es inversible. (D) es falsa: para <span class=\"tex\">k=0</span>, por ejemplo, el determinante es <span class=\"tex\">-4\\neq0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 3 · ej. 5</span>Considerá la matriz <span class=\"tex\">A=\\begin{pmatrix} 1 &amp; 0 &amp; -1 \\\\ k &amp; 3 &amp; 0 \\\\ -3 &amp; 0 &amp; k^2 \\end{pmatrix}</span> con <span class=\"tex\">k\\in\\mathbb{R}</span>. Elegí la única opción que indica el/los valores de <span class=\"tex\">k</span> para el/los cual/es la matriz es inversible. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">|k|\\neq\\sqrt{3}</span>",
   "<span class=\"tex\">k\\in\\mathbb{R}</span>",
   "<span class=\"tex\">|k|=\\sqrt{3}</span>",
   "Para ningún valor <span class=\"tex\">k\\in\\mathbb{R}</span>"
  ],
  "c": 0,
  "ex": "<p><b>Determinantes, tipo 2 · inversible según un parámetro</b></p><p>Desarrollamos por la segunda columna, que tiene dos ceros: la única entrada no nula es <span class=\"tex\">3</span>, en la posición <span class=\"tex\">(2,2)</span>, con signo <span class=\"tex\">+</span>. Entonces <span class=\"tex\">\\det(A)=3\\cdot\\begin{vmatrix}1&amp;-1\\\\-3&amp;k^2\\end{vmatrix}=3\\,(k^2-3)=3k^2-9</span>.</p>\n<p>La matriz es inversible cuando <span class=\"tex\">3k^2-9\\neq0\\iff k^2\\neq3\\iff|k|\\neq\\sqrt3</span>.</p>\n<p>La correcta es la <b>(A)</b>. (B) es falsa: para <span class=\"tex\">k=\\pm\\sqrt3</span> el determinante es cero. (C) es falsa: <span class=\"tex\">|k|=\\sqrt3</span> son los valores donde <b>no</b> es inversible. (D) es falsa: para <span class=\"tex\">k=0</span> el determinante es <span class=\"tex\">-9\\neq0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 3 · ej. 6</span><span class=\"tex\">A, B, C</span> son matrices de <span class=\"tex\">3 \\times 3</span> tales que: <span class=\"tex\">\\det(B) = 9</span>, <span class=\"tex\">A = 4B + BC</span> y <span class=\"tex\">C = \\begin{pmatrix} -3 &amp; -6 &amp; 2 \\\\ 3 &amp; -4 &amp; 5 \\\\ -1 &amp; 2 &amp; -1 \\end{pmatrix}</span>. Elegí la única opción que muestra el determinante de la matriz <span class=\"tex\">A</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">86</span>",
   "<span class=\"tex\">34</span>",
   "<span class=\"tex\">774</span>",
   "<span class=\"tex\">342</span>"
  ],
  "c": 2,
  "ex": "<p><b>Determinantes, tipo 3 · determinante de un producto</b></p><p>Sacamos factor común <span class=\"tex\">B</span> a la izquierda: <span class=\"tex\">A=4B+BC=B(4I+C)</span>, con <span class=\"tex\">I</span> la identidad de <span class=\"tex\">3\\times3</span>. Entonces <span class=\"tex\">\\det(A)=\\det(B)\\cdot\\det(4I+C)</span>.</p>\n<p>Calculamos <span class=\"tex\">4I+C=\\begin{pmatrix}1&amp;-6&amp;2\\\\3&amp;0&amp;5\\\\-1&amp;2&amp;3\\end{pmatrix}</span> (sumamos <span class=\"tex\">4</span> en la diagonal) y su determinante, desarrollando por la primera fila:</p>\n<div class=\"tex\">\\det(4I+C)=1\\begin{vmatrix}0&amp;5\\\\2&amp;3\\end{vmatrix}-(-6)\\begin{vmatrix}3&amp;5\\\\-1&amp;3\\end{vmatrix}+2\\begin{vmatrix}3&amp;0\\\\-1&amp;2\\end{vmatrix}=1(-10)+6(14)+2(6)=86.</div>\n<p>Entonces <span class=\"tex\">\\det(A)=9\\cdot86=774</span>.</p>\n<p>La correcta es la <b>(C)</b>. (A) es falsa: <span class=\"tex\">86</span> es sólo <span class=\"tex\">\\det(4I+C)</span>, falta multiplicar por <span class=\"tex\">\\det(B)=9</span>. (B) es falsa: <span class=\"tex\">34</span> es <span class=\"tex\">\\det(C)</span>, es decir que se olvidó sumar <span class=\"tex\">4I</span>. (D) es falsa: <span class=\"tex\">342</span> no sale de ninguna cuenta correcta (es <span class=\"tex\">9\\cdot38</span>, y <span class=\"tex\">38</span> no es el determinante de <span class=\"tex\">4I+C</span>).</p>"
 }
]);

registerExercises('algebra-segundo-parcial', '4', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 4</span>Considerá la matriz asociada <span class=\"tex\">A_T=\\begin{pmatrix} 1 &amp; 2 &amp; 2 \\\\ 0 &amp; k &amp; 2k \\\\ 1 &amp; -1 &amp; -k \\end{pmatrix}</span> la cual está asociada a una <span class=\"tex\">T:\\mathbb{R}^3\\to\\mathbb{R}^3</span>. Indicá la opción que muestra todos los valores de <span class=\"tex\">k\\in\\mathbb{R}</span> para los cuales se cumple que <span class=\"tex\">T(-1;2;-1)=(1,0,-2)</span> <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">k=2</span>",
   "<span class=\"tex\">k=1</span>",
   "<span class=\"tex\">k=-1</span>",
   "<span class=\"tex\">k=-2</span>"
  ],
  "c": 1,
  "ex": "<p><b>Tipo 1 · valor de <span class=\"tex\">k</span> para que <span class=\"tex\">T(\\vec v)</span> sea un vector dado</b></p><p>Calculamos <span class=\"tex\">A_T\\cdot\\vec v</span> con <span class=\"tex\">\\vec v=(-1;2;-1)</span>:</p>\n<div class=\"tex\">\\begin{pmatrix}1&amp;2&amp;2\\\\0&amp;k&amp;2k\\\\1&amp;-1&amp;-k\\end{pmatrix}\\begin{pmatrix}-1\\\\2\\\\-1\\end{pmatrix}=\\begin{pmatrix}-1+4-2\\\\2k-2k\\\\-1-2+k\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\\\k-3\\end{pmatrix}.</div>\n<p>Las dos primeras componentes ya son <span class=\"tex\">1</span> y <span class=\"tex\">0</span> (sin importar <span class=\"tex\">k</span>), como pide <span class=\"tex\">T(\\vec v)=(1;0;-2)</span>. La tercera exige <span class=\"tex\">k-3=-2</span>, o sea <span class=\"tex\">k=1</span>.</p><p>La correcta es la <b>(B)</b>: <span class=\"tex\">k=1</span>. (A) <span class=\"tex\">k=2</span> es falsa: la tercera componente daría <span class=\"tex\">-1\\neq-2</span>. (C) <span class=\"tex\">k=-1</span> es falsa: daría <span class=\"tex\">-4</span>. (D) <span class=\"tex\">k=-2</span> es falsa: daría <span class=\"tex\">-5</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 5 · ej. 4</span>Considerá la matriz <span class=\"tex\">A_T=\\begin{pmatrix} -8 &amp; 1 &amp; 2 \\\\ 0 &amp; k &amp; 2k \\\\ 1 &amp; -2 &amp; -k \\end{pmatrix}</span> la cual está asociada a una <span class=\"tex\">T:\\mathbb{R}^3\\to\\mathbb{R}^3</span>. Indicá la opción que muestra todos los valores de <span class=\"tex\">k\\in\\mathbb{R}</span> para los cuales se cumple que <span class=\"tex\">T(1;3;-1)=(-7,-3;2k-2)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">k=2</span>",
   "<span class=\"tex\">k=3</span>",
   "<span class=\"tex\">k=-3</span>",
   "<span class=\"tex\">k=-2</span>"
  ],
  "c": 2,
  "ex": "<p><b>Tipo 1 · valor de <span class=\"tex\">k</span> para que <span class=\"tex\">T(\\vec v)</span> sea un vector dado</b></p><p>Calculamos <span class=\"tex\">A_T\\cdot\\vec v</span> con <span class=\"tex\">\\vec v=(1;3;-1)</span> (el enunciado mezcla comas y punto y coma, pero el vector pedido es <span class=\"tex\">(-7;-3;2k-2)</span>):</p>\n<div class=\"tex\">\\begin{pmatrix}-8&amp;1&amp;2\\\\0&amp;k&amp;2k\\\\1&amp;-2&amp;-k\\end{pmatrix}\\begin{pmatrix}1\\\\3\\\\-1\\end{pmatrix}=\\begin{pmatrix}-8+3-2\\\\3k-2k\\\\1-6+k\\end{pmatrix}=\\begin{pmatrix}-7\\\\k\\\\k-5\\end{pmatrix}.</div>\n<p>La primera componente ya coincide (<span class=\"tex\">-7</span>). La segunda pide <span class=\"tex\">k=-3</span>. Comprobamos con la tercera: <span class=\"tex\">k-5=-8</span> y <span class=\"tex\">2k-2=-8</span> (cumple).</p>\n<p>La correcta es la <b>(C)</b>: <span class=\"tex\">k=-3</span>. (A) <span class=\"tex\">k=2</span> es falsa: la segunda componente daría <span class=\"tex\">2\\neq-3</span>. (B) <span class=\"tex\">k=3</span> es falsa: daría <span class=\"tex\">3\\neq-3</span>. (D) <span class=\"tex\">k=-2</span> es falsa: daría <span class=\"tex\">-2\\neq-3</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 8 · ej. 1</span>Considerá la matriz asociada <span class=\"tex\">A_T=\\begin{pmatrix}1&amp;2&amp;2\\\\ 0&amp;k&amp;2k\\\\ 1&amp;-1&amp;-k\\end{pmatrix}</span> la cual está asociada a una <span class=\"tex\">T:\\mathbb{R}^3\\to\\mathbb{R}^3</span>. Indicá la opción que muestra todos los valores de <span class=\"tex\">k\\in\\mathbb{R}</span> para los cuales se cumple que <span class=\"tex\">T(-1;2;-1)=(1,0;-2)</span> <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">k=2</span>",
   "<span class=\"tex\">k=1</span>",
   "<span class=\"tex\">k=-1</span>",
   "<span class=\"tex\">k=-2</span>"
  ],
  "c": 1,
  "ex": "<p><b>Tipo 1 · valor de <span class=\"tex\">k</span> para que <span class=\"tex\">T(\\vec v)</span> sea un vector dado</b></p><p>Calculamos <span class=\"tex\">A_T\\cdot\\vec v</span> con <span class=\"tex\">\\vec v=(-1;2;-1)</span>:</p>\n<div class=\"tex\">\\begin{pmatrix}1&amp;2&amp;2\\\\0&amp;k&amp;2k\\\\1&amp;-1&amp;-k\\end{pmatrix}\\begin{pmatrix}-1\\\\2\\\\-1\\end{pmatrix}=\\begin{pmatrix}-1+4-2\\\\2k-2k\\\\-1-2+k\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\\\k-3\\end{pmatrix}.</div>\n<p>Las dos primeras componentes ya son <span class=\"tex\">1</span> y <span class=\"tex\">0</span> (sin importar <span class=\"tex\">k</span>), como pide <span class=\"tex\">T(\\vec v)=(1;0;-2)</span>. La tercera exige <span class=\"tex\">k-3=-2</span>, o sea <span class=\"tex\">k=1</span>.</p><p>La correcta es la <b>(B)</b>: <span class=\"tex\">k=1</span>. (A) <span class=\"tex\">k=2</span> es falsa: la tercera componente daría <span class=\"tex\">-1\\neq-2</span>. (C) <span class=\"tex\">k=-1</span> es falsa: daría <span class=\"tex\">-4</span>. (D) <span class=\"tex\">k=-2</span> es falsa: daría <span class=\"tex\">-5</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 3</span>Considerá la transformación lineal <span class=\"tex\">T:\\mathbb{R}^3\\to\\mathbb{R}^3</span> tal que una base de la imagen es <span class=\"tex\">\\{(1,-1,2),(1,1,1),(-1,-1,2)\\}</span>. Elegí la opción que representa una fórmula de <span class=\"tex\">T</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">T(x,y,z)=(x+z,-x-y-z,2x+y+2z)</span>",
   "<span class=\"tex\">T(x,y,z)=(x+y-z,-x+y-z,2x+y+2z)</span>",
   "<span class=\"tex\">T(x,y,z)=(x+2y-3z,-x+y-z,2x+y-2z)</span>",
   "<span class=\"tex\">T(x,y,z)=(x+y-z,x+3z,2x+y+2z)</span>"
  ],
  "c": 1,
  "ex": "<p><b>Tipo 2 · fórmula de <span class=\"tex\">T</span> a partir de una base de la imagen</b></p><p>La base de la imagen tiene 3 vectores de <span class=\"tex\">\\mathbb{R}^3</span> linealmente independientes (el determinante de la matriz que forman es <span class=\"tex\">6\\neq0</span>), así que <span class=\"tex\">\\operatorname{Im}(T)=\\mathbb{R}^3</span>. Entonces la matriz de <span class=\"tex\">T</span> debe tener rango <span class=\"tex\">3</span>, es decir <b>determinante distinto de cero</b>. Además, la fórmula natural es <span class=\"tex\">T(x,y,z)=x(1,-1,2)+y(1,1,1)+z(-1,-1,2)</span>, que usa los vectores de la base como columnas.</p>\n<p>Calculamos el determinante de cada opción:</p>\n<ul><li>(A): las columnas <span class=\"tex\">1</span> y <span class=\"tex\">3</span> son iguales, <span class=\"tex\">(1;-1;2)</span>. <span class=\"tex\">\\det=0</span>.</li>\n<li>(B): <span class=\"tex\">T(x,y,z)=(x+y-z,\\,-x+y-z,\\,2x+y+2z)</span> tiene por columnas <span class=\"tex\">(1;-1;2)</span>, <span class=\"tex\">(1;1;1)</span> y <span class=\"tex\">(-1;-1;2)</span>: son exactamente los vectores de la base. <span class=\"tex\">\\det=6\\neq0</span>.</li>\n<li>(C): <span class=\"tex\">\\det\\begin{pmatrix}1&amp;2&amp;-3\\\\-1&amp;1&amp;-1\\\\2&amp;1&amp;-2\\end{pmatrix}=-1-8+9=0</span>.</li>\n<li>(D): <span class=\"tex\">\\det\\begin{pmatrix}1&amp;1&amp;-1\\\\1&amp;0&amp;3\\\\2&amp;1&amp;2\\end{pmatrix}=-3+4-1=0</span>.</li></ul>\n<p>La correcta es la <b>(B)</b>. (A), (C) y (D) son falsas porque su imagen tiene dimensión <span class=\"tex\">2</span> (determinante cero): no pueden tener por imagen a un subespacio de dimensión <span class=\"tex\">3</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 5 · ej. 3</span>Considerá la transformación lineal <span class=\"tex\">T:\\mathbb{R}^3\\to\\mathbb{R}^3</span> tal que una base de la imagen es <span class=\"tex\">\\{(3,-1,2),(1,1,5),(-5,4,3)\\}</span>. Elegí la opción que representa una fórmula de <span class=\"tex\">T</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">T(x,y,z)=(3x-5y+2,x+4y+2z,2x+3y+10z)</span>",
   "<span class=\"tex\">T(x,y,z)=(3x-y+8z,-x+4y+2z,2x+3y+10z)</span>",
   "<span class=\"tex\">T(x,y,z)=(3x-5y+2z,x-4y-2z,2x-y+4z)</span>",
   "<span class=\"tex\">T(x,y,z)=(3x-5y+2z,-x+4y+2z,2x+3y+10z)</span>"
  ],
  "c": 3,
  "ex": "<p><b>Tipo 2 · fórmula de <span class=\"tex\">T</span> a partir de una base de la imagen</b></p><p>La base de la imagen tiene 3 vectores de <span class=\"tex\">\\mathbb{R}^3</span> y son independientes (el determinante de la matriz que forman es <span class=\"tex\">-5\\neq0</span>), así que <span class=\"tex\">\\operatorname{Im}(T)=\\mathbb{R}^3</span>. La matriz de <span class=\"tex\">T</span> debe tener <b>determinante distinto de cero</b>.</p>\n<ul><li>(A): <span class=\"tex\">T(x,y,z)=(3x-5y+2,\\ \\dots)</span> tiene un <span class=\"tex\">+2</span> suelto en la primera componente: <span class=\"tex\">T(0,0,0)=(2,0,0)\\neq(0,0,0)</span>. No es lineal.</li>\n<li>(B): <span class=\"tex\">\\det\\begin{pmatrix}3&amp;-1&amp;8\\\\-1&amp;4&amp;2\\\\2&amp;3&amp;10\\end{pmatrix}=3(34)+1(-14)+8(-11)=102-14-88=0</span>.</li>\n<li>(C): <span class=\"tex\">\\det\\begin{pmatrix}3&amp;-5&amp;2\\\\1&amp;-4&amp;-2\\\\2&amp;-1&amp;4\\end{pmatrix}=3(-18)+5(8)+2(7)=-54+40+14=0</span>.</li>\n<li>(D): <span class=\"tex\">T(x,y,z)=(3x-5y+2z,\\,-x+4y+2z,\\,2x+3y+10z)</span> tiene por columnas <span class=\"tex\">(3;-1;2)</span>, <span class=\"tex\">(-5;4;3)</span> y <span class=\"tex\">(2;2;10)=2\\,(1;1;5)</span>: son los vectores de la base (uno multiplicado por <span class=\"tex\">2</span>). <span class=\"tex\">\\det\\begin{pmatrix}3&amp;-5&amp;2\\\\-1&amp;4&amp;2\\\\2&amp;3&amp;10\\end{pmatrix}=102-70-22=10\\neq0</span>.</li></ul>\n<p>La correcta es la <b>(D)</b>. (A) no es una transformación lineal, y (B) y (C) tienen determinante cero: su imagen tiene dimensión <span class=\"tex\">2</span> y no puede ser <span class=\"tex\">\\mathbb{R}^3</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 3 · ej. 7</span>Indicá cuál es la fórmula de la transformación lineal <span class=\"tex\">T: \\mathbb{R}^2 \\to \\mathbb{R}^3</span> que tiene <span class=\"tex\">\\operatorname{Im}(T) = \\langle (1,0,1) \\rangle</span> y <span class=\"tex\">\\operatorname{Nu}(T) = \\{(x_1,x_2) \\in \\mathbb{R}^2 : x_2 - 3x_1 = 0\\}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">T(x_1,x_2) = (x_2+3x_1,\\ 0,\\ x_2-3x_1)</span>",
   "<span class=\"tex\">T(x_1,x_2) = (x_2-3x_1,\\ 0,\\ x_2+3x_1)</span>",
   "<span class=\"tex\">T(x_1,x_2) = (x_2-3x_1,\\ 0,\\ x_2-3x_1)</span>",
   "<span class=\"tex\">T(x_1,x_2) = (x_2-3x_1,\\ x_2-3x_1)</span>"
  ],
  "c": 2,
  "ex": "<p><b>Tipo 3 · fórmula de <span class=\"tex\">T</span> a partir de núcleo e imagen</b></p><p>El núcleo es <span class=\"tex\">\\{x_2-3x_1=0\\}</span>, o sea <span class=\"tex\">\\operatorname{Nu}(T)=\\langle(1,3)\\rangle</span>: entonces <span class=\"tex\">T(1,3)=(0,0,0)</span>. La imagen es <span class=\"tex\">\\langle(1,0,1)\\rangle</span>, así que completamos la base con <span class=\"tex\">(0,1)</span> y pedimos <span class=\"tex\">T(0,1)=(1,0,1)</span>.</p>\n<p>Escribimos <span class=\"tex\">(x_1,x_2)=\\alpha(1,3)+\\beta(0,1)</span>: de la primera coordenada <span class=\"tex\">\\alpha=x_1</span>, y de la segunda <span class=\"tex\">3\\alpha+\\beta=x_2</span>, es decir <span class=\"tex\">\\beta=x_2-3x_1</span>. Aplicando <span class=\"tex\">T</span>:</p>\n<div class=\"tex\">T(x_1,x_2)=\\alpha\\cdot\\vec 0+\\beta\\,(1,0,1)=(x_2-3x_1)\\,(1,0,1)=(x_2-3x_1,\\ 0,\\ x_2-3x_1).</div>\n<p>La correcta es la <b>(C)</b>. Verificamos con el núcleo: <span class=\"tex\">T(1,3)=(3-3,0,3-3)=(0,0,0)</span>. (A) es falsa: <span class=\"tex\">T(1,3)=(3+3,0,3-3)=(6,0,0)\\neq\\vec 0</span>, así que <span class=\"tex\">(1,3)</span> no está en el núcleo. (B) es falsa: <span class=\"tex\">T(1,3)=(0,0,6)\\neq\\vec 0</span>. (D) es falsa: sólo tiene dos componentes, pero <span class=\"tex\">T</span> debe llegar a <span class=\"tex\">\\mathbb{R}^3</span> (así figura en el examen).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 2 · ej. 3</span>Considerá la transformación lineal <span class=\"tex\">T:\\mathbb{R}^2\\to\\mathbb{R}^2</span> definida por <span class=\"tex\">T(x,y)=(3x-2y,x-y)</span>. Elegí la opción correcta: <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "La matriz asociada a la transformación lineal <span class=\"tex\">T^{-1}</span> es <span class=\"tex\">\\begin{pmatrix} 1 &amp; -2 \\\\ 1 &amp; -3 \\end{pmatrix}</span>",
   "La base del espacio imagen de <span class=\"tex\">T</span> es <span class=\"tex\">\\{(2,-4);(-1,2)\\}</span>",
   "<span class=\"tex\">\\operatorname{Nu}(T)=\\{(1,-\\frac{3}{2})\\}</span>",
   "La matriz asociada a la transformación lineal <span class=\"tex\">T</span> es <span class=\"tex\">\\begin{pmatrix} 3 &amp; -2 \\\\ 1 &amp; 1 \\end{pmatrix}</span>"
  ],
  "c": 0,
  "ex": "<p><b>Tipo 4 · matriz, inversa, imagen y núcleo en <span class=\"tex\">\\mathbb{R}^2</span></b></p><p>Con <span class=\"tex\">T(x,y)=(3x-2y,\\,x-y)</span>: <span class=\"tex\">T(1,0)=(3,1)</span> y <span class=\"tex\">T(0,1)=(-2,-1)</span>, así que <span class=\"tex\">A_T=\\begin{pmatrix}3&amp;-2\\\\1&amp;-1\\end{pmatrix}</span>. Su determinante es <span class=\"tex\">3\\cdot(-1)-(-2)\\cdot1=-1\\neq0</span> y la inversa es</p>\n<div class=\"tex\">A_T^{-1}=\\frac{1}{-1}\\begin{pmatrix}-1&amp;2\\\\-1&amp;3\\end{pmatrix}=\\begin{pmatrix}1&amp;-2\\\\1&amp;-3\\end{pmatrix}.</div>\n<p>(Se comprueba: <span class=\"tex\">\\begin{pmatrix}3&amp;-2\\\\1&amp;-1\\end{pmatrix}\\begin{pmatrix}1&amp;-2\\\\1&amp;-3\\end{pmatrix}=\\begin{pmatrix}1&amp;0\\\\0&amp;1\\end{pmatrix}</span>.)</p>\n<p>La correcta es la <b>(A)</b>. (B) es falsa: <span class=\"tex\">(2,-4)=-2\\,(-1,2)</span>, son dependientes, no forman una base; la imagen es <span class=\"tex\">\\mathbb{R}^2</span> y una base tiene dos vectores independientes. (C) es falsa: como <span class=\"tex\">\\det\\neq0</span>, el núcleo es <span class=\"tex\">\\{(0,0)\\}</span>; además <span class=\"tex\">T(1,-\\frac32)=(6;\\frac52)\\neq\\vec 0</span>. (D) es falsa: la matriz de <span class=\"tex\">T</span> es <span class=\"tex\">\\begin{pmatrix}3&amp;-2\\\\1&amp;-1\\end{pmatrix}</span>; la opción tiene <span class=\"tex\">+1</span> en lugar de <span class=\"tex\">-1</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 1 · ej. 3</span>Considerá la transformación lineal <span class=\"tex\">T:\\mathbb{R}^2\\to\\mathbb{R}^2</span> definida por <span class=\"tex\">T(x,y)=(2x-y,3x+2y)</span>. Elegí la opción correcta. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "La matriz asociada a la transformación lineal <span class=\"tex\">T</span> es <span class=\"tex\">\\begin{pmatrix}2&amp;1\\\\3&amp;2\\end{pmatrix}</span>",
   "La base del espacio imagen de <span class=\"tex\">T</span> es <span class=\"tex\">\\{(2,3)(-1,2)\\}</span>",
   "<span class=\"tex\">\\operatorname{Nu}(T)=\\{(1,2)\\}</span>",
   "La matriz asociada a la transformación lineal <span class=\"tex\">T^{-1}</span> es <span class=\"tex\">\\begin{pmatrix}2&amp;-1\\\\-3&amp;2\\end{pmatrix}</span>"
  ],
  "c": 1,
  "ex": "<p><b>Tipo 4 · matriz, inversa, imagen y núcleo en <span class=\"tex\">\\mathbb{R}^2</span></b></p><p>Con <span class=\"tex\">T(x,y)=(2x-y,\\,3x+2y)</span>: <span class=\"tex\">T(1,0)=(2,3)</span> y <span class=\"tex\">T(0,1)=(-1,2)</span>, así que <span class=\"tex\">A_T=\\begin{pmatrix}2&amp;-1\\\\3&amp;2\\end{pmatrix}</span>. Su determinante es <span class=\"tex\">2\\cdot2-(-1)\\cdot3=7\\neq0</span>, entonces <span class=\"tex\">T</span> es inversible, el núcleo es <span class=\"tex\">\\{(0,0)\\}</span> y la imagen es todo <span class=\"tex\">\\mathbb{R}^2</span>. La inversa es</p>\n<div class=\"tex\">A_T^{-1}=\\frac17\\begin{pmatrix}2&amp;1\\\\-3&amp;2\\end{pmatrix}.</div>\n<p>Las columnas <span class=\"tex\">(2,3)</span> y <span class=\"tex\">(-1,2)</span> son linealmente independientes (<span class=\"tex\">\\det=7\\neq0</span>), así que forman una base de la imagen. (La opción lo escribe sin la coma entre los dos vectores; es un error de tipeo del examen.)</p>\n<p>La correcta es la <b>(B)</b>. (A) es falsa: la matriz de <span class=\"tex\">T</span> tiene <span class=\"tex\">-1</span> en la posición <span class=\"tex\">(1,2)</span>, la opción pone <span class=\"tex\">+1</span>. (C) es falsa: <span class=\"tex\">T(1,2)=(0,7)\\neq\\vec 0</span>, y el núcleo es <span class=\"tex\">\\{(0,0)\\}</span>. (D) es falsa: no es la inversa: le falta el factor <span class=\"tex\">\\frac17</span> y tiene <span class=\"tex\">-1</span> en la posición <span class=\"tex\">(1,2)</span> donde la inversa tiene <span class=\"tex\">+1</span>. Además <span class=\"tex\">A_T\\cdot\\begin{pmatrix}2&amp;-1\\\\-3&amp;2\\end{pmatrix}=\\begin{pmatrix}7&amp;-4\\\\0&amp;1\\end{pmatrix}</span>, no la identidad.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 3</span>Dada la transformación lineal <span class=\"tex\">T(x;y;z)=(x-z;\\,x+2y-4z;\\,2x-y)</span>, elegí la opción que muestra la matriz asociada la transformación <span class=\"tex\">T^{-1}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; -1 \\\\ 1 &amp; 2 &amp; -4 \\\\ 2 &amp; -1 &amp; 0 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} -2/15 &amp; 2/15 &amp; 1/5 \\\\ 1/5 &amp; 1/5 &amp; -1/5 \\\\ 2/15 &amp; 2/5 &amp; 1/5 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 2/15 &amp; 1/15 &amp; 2/5 \\\\ 3/5 &amp; -1/5 &amp; -1/5 \\\\ 4/5 &amp; 2/15 &amp; -1/5 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} -4 &amp; 1 &amp; 2 \\\\ -8 &amp; 2 &amp; 3 \\\\ -5 &amp; 1 &amp; 2 \\end{pmatrix}</span>"
  ],
  "c": 3,
  "ex": "<p><b>Tipo 5 · matriz de la inversa en <span class=\"tex\">\\mathbb{R}^3</span></b></p><p>La matriz de <span class=\"tex\">T(x;y;z)=(x-z;\\,x+2y-4z;\\,2x-y)</span> es <span class=\"tex\">A=\\begin{pmatrix}1&amp;0&amp;-1\\\\1&amp;2&amp;-4\\\\2&amp;-1&amp;0\\end{pmatrix}</span>, y <span class=\"tex\">\\det(A)=1\\cdot(0-4)-0+(-1)(-1-4)=-4+5=1</span>. Invertimos con Gauss-Jordan sobre <span class=\"tex\">(A\\,|\\,I)</span>:</p>\n<ul><li><span class=\"tex\">F_2-F_1</span> da <span class=\"tex\">(0;2;-3\\,|\\,-1;1;0)</span> y <span class=\"tex\">F_3-2F_1</span> da <span class=\"tex\">(0;-1;2\\,|\\,-2;0;1)</span>.</li>\n<li><span class=\"tex\">F_2+2F_3</span> da <span class=\"tex\">(0;0;1\\,|\\,-5;1;2)</span>: es la tercera fila de <span class=\"tex\">A^{-1}</span>.</li>\n<li><span class=\"tex\">F_3-2\\cdot(0;0;1\\,|\\,-5;1;2)</span> da <span class=\"tex\">(0;-1;0\\,|\\,8;-2;-3)</span>, y multiplicando por <span class=\"tex\">-1</span>: <span class=\"tex\">(0;1;0\\,|\\,-8;2;3)</span>, segunda fila de <span class=\"tex\">A^{-1}</span>.</li>\n<li><span class=\"tex\">F_1+(0;0;1\\,|\\,-5;1;2)</span> da <span class=\"tex\">(1;0;0\\,|\\,-4;1;2)</span>, primera fila.</li></ul>\n<div class=\"tex\">A^{-1}=\\begin{pmatrix}-4&amp;1&amp;2\\\\-8&amp;2&amp;3\\\\-5&amp;1&amp;2\\end{pmatrix}.</div>\n<p>La correcta es la <b>(D)</b>. Para las otras alcanza con una entrada: la primera fila de <span class=\"tex\">A</span> por la primera columna de la opción debe dar <span class=\"tex\">1</span>. (A) es la matriz de <span class=\"tex\">T</span> misma, no su inversa: <span class=\"tex\">(1;0;-1)\\cdot(1;1;2)=-1\\neq1</span>. (B): <span class=\"tex\">(1;0;-1)\\cdot\\left(-\\frac2{15};\\frac15;\\frac2{15}\\right)=-\\frac4{15}\\neq1</span>. (C): <span class=\"tex\">(1;0;-1)\\cdot\\left(\\frac2{15};\\frac35;\\frac45\\right)=-\\frac23\\neq1</span>. Además, como <span class=\"tex\">\\det(A)=1</span>, la inversa tiene entradas enteras, lo que ya descarta (B) y (C).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 1 · ej. 3</span>Dada la transformación lineal <span class=\"tex\">T(x;y;z)=(x+y+z;\\,x-2y+4z;\\,2x-z)</span>, elegí la opción que muestra la matriz asociada la transformación <span class=\"tex\">T^{-1}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 1 &amp; 1 \\\\ 1 &amp; -2 &amp; 4 \\\\ 2 &amp; 0 &amp; -1 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} -2/15 &amp; 2/15 &amp; 2/5 \\\\ 3/5 &amp; -1/5 &amp; -1/5 \\\\ 4/15 &amp; 2/5 &amp; 1/5 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 2/15 &amp; 1/15 &amp; 2/5 \\\\ 3/5 &amp; -1/5 &amp; -1/5 \\\\ 4/15 &amp; 2/15 &amp; -1/5 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} -4 &amp; 1 &amp; 2 \\\\ -8 &amp; 2 &amp; 3 \\\\ -5 &amp; 1 &amp; 2 \\end{pmatrix}</span>"
  ],
  "c": 2,
  "ex": "<p><b>Tipo 5 · matriz de la inversa en <span class=\"tex\">\\mathbb{R}^3</span></b></p><p>La matriz de <span class=\"tex\">T(x;y;z)=(x+y+z;\\,x-2y+4z;\\,2x-z)</span> es <span class=\"tex\">A=\\begin{pmatrix}1&amp;1&amp;1\\\\1&amp;-2&amp;4\\\\2&amp;0&amp;-1\\end{pmatrix}</span>, y <span class=\"tex\">\\det(A)=1\\cdot2-1\\cdot(-1-8)+1\\cdot(0+4)=2+9+4=15</span>. Como el determinante es <span class=\"tex\">15</span>, la inversa va con denominador <span class=\"tex\">15</span>. Para decidir entre las opciones, multiplicamos la primera fila de <span class=\"tex\">A</span>, <span class=\"tex\">(1;1;1)</span>, por la primera columna de cada opción: tiene que dar <span class=\"tex\">1</span>.</p>\n<ul><li>(A) es la matriz de <span class=\"tex\">T</span> misma: <span class=\"tex\">(1;1;1)\\cdot(1;1;2)=4\\neq1</span>.</li>\n<li>(B): <span class=\"tex\">(1;1;1)\\cdot\\left(-\\frac2{15};\\frac35;\\frac4{15}\\right)=\\frac{-2+9+4}{15}=\\frac{11}{15}\\neq1</span>.</li>\n<li>(D): <span class=\"tex\">(1;1;1)\\cdot(-4;-8;-5)=-17\\neq1</span>.</li>\n<li>(C): <span class=\"tex\">(1;1;1)\\cdot\\left(\\frac2{15};\\frac35;\\frac4{15}\\right)=\\frac{2+9+4}{15}=1</span>. Y la primera columna entera funciona: <span class=\"tex\">(1;-2;4)\\cdot\\left(\\frac2{15};\\frac35;\\frac4{15}\\right)=\\frac{2-18+16}{15}=0</span> y <span class=\"tex\">(2;0;-1)\\cdot\\left(\\frac2{15};\\frac35;\\frac4{15}\\right)=\\frac4{15}-\\frac4{15}=0</span>.</li></ul>\n<p>La correcta es la <b>(C)</b>, que es <span class=\"tex\">A^{-1}=\\begin{pmatrix}\\frac2{15}&amp;\\frac1{15}&amp;\\frac25\\\\\\frac35&amp;-\\frac15&amp;-\\frac15\\\\\\frac4{15}&amp;\\frac2{15}&amp;-\\frac15\\end{pmatrix}</span>. Las otras tres fallan en la primera columna, como se vio arriba.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 9 · ej. 3</span>Considerá la transformación lineal <span class=\"tex\">T:\\mathbb{R}^4\\to\\mathbb{R}^3</span>; <span class=\"tex\">T(x_1;x_2;x_3;x_4)=(x_1+x_2+2x_3+x_4;x_1-2x_2+4x_4;x_2-x_4)</span>. Indicá la única opción que muestra una base para el núcleo de <span class=\"tex\">T</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\{(0;0;0;0)\\}</span>",
   "<span class=\"tex\">\\{(-2;1;0);(-2;1;1);(1;0;1)\\}</span>",
   "<span class=\"tex\">\\{(1;1;0;-1);(-2;-2;2;2)\\}</span>",
   "<span class=\"tex\">\\{(-2;1;0;1)\\}</span>"
  ],
  "c": 3,
  "ex": "<p><b>Tipo 6 · base del núcleo</b></p><p>Planteamos <span class=\"tex\">T(\\vec x)=\\vec 0</span>: <span class=\"tex\">x_1+x_2+2x_3+x_4=0</span>, <span class=\"tex\">x_1-2x_2+4x_4=0</span>, <span class=\"tex\">x_2-x_4=0</span>. De la tercera, <span class=\"tex\">x_2=x_4</span>. De la segunda, <span class=\"tex\">x_1=2x_2-4x_4=-2x_4</span>. En la primera: <span class=\"tex\">-2x_4+x_4+2x_3+x_4=2x_3=0</span>, o sea <span class=\"tex\">x_3=0</span>. Queda <span class=\"tex\">(x_1;x_2;x_3;x_4)=x_4\\,(-2;1;0;1)</span>, con <span class=\"tex\">x_4</span> libre: <span class=\"tex\">\\operatorname{Nu}(T)=\\langle(-2;1;0;1)\\rangle</span>, de dimensión <span class=\"tex\">1</span>.</p>\n<p>La correcta es la <b>(D)</b>. (A) es falsa: <span class=\"tex\">\\mathbb{R}^4\\to\\mathbb{R}^3</span> siempre tiene núcleo no nulo (hay más incógnitas que ecuaciones). (B) es falsa: sus vectores tienen 3 coordenadas y el núcleo está en <span class=\"tex\">\\mathbb{R}^4</span>. (C) es falsa: <span class=\"tex\">(1;1;0;-1)</span> no cumple la tercera ecuación (<span class=\"tex\">x_2-x_4=2\\neq0</span>), y además una base del núcleo tiene un solo vector.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 12 · ej. 7</span>Considerá la transformación lineal <span class=\"tex\">T: \\mathbb{R}^4 \\to \\mathbb{R}^3</span>; <span class=\"tex\">T(x_1;x_2;x_3;x_4) = (x_1-x_2-3x_3+x_4;\\ x_1-2x_2-2x_4;\\ x_2-x_4)</span>. Indicá la única opción que muestra una base para el núcleo de <span class=\"tex\">T</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\{(0;0;0;0)\\}</span>",
   "<span class=\"tex\">\\{(12;3;4;3)\\}</span>",
   "<span class=\"tex\">\\{(1;1;0;-1);(12;3;4;3)\\}</span>",
   "<span class=\"tex\">\\{(12;-3;4;3)\\}</span>"
  ],
  "c": 1,
  "ex": "<p><b>Tipo 6 · base del núcleo</b></p><p>Planteamos <span class=\"tex\">T(\\vec x)=\\vec 0</span>: <span class=\"tex\">x_1-x_2-3x_3+x_4=0</span>, <span class=\"tex\">x_1-2x_2-2x_4=0</span>, <span class=\"tex\">x_2-x_4=0</span>. De la tercera, <span class=\"tex\">x_2=x_4</span>. De la segunda, <span class=\"tex\">x_1=2x_2+2x_4=4x_4</span>. En la primera: <span class=\"tex\">4x_4-x_4-3x_3+x_4=4x_4-3x_3=0</span>, o sea <span class=\"tex\">x_3=\\frac43x_4</span>. Queda <span class=\"tex\">x_4\\left(4;1;\\tfrac43;1\\right)</span>; multiplicando por <span class=\"tex\">3</span> para sacar la fracción, <span class=\"tex\">\\operatorname{Nu}(T)=\\langle(12;3;4;3)\\rangle</span>.</p>\n<p>La correcta es la <b>(B)</b>. Comprobación: <span class=\"tex\">12-3-12+3=0</span>, <span class=\"tex\">12-6-6=0</span>, <span class=\"tex\">3-3=0</span>. (A) es falsa: el núcleo no es <span class=\"tex\">\\{\\vec 0\\}</span> (más incógnitas que ecuaciones). (C) es falsa: <span class=\"tex\">(1;1;0;-1)</span> no cumple la tercera ecuación (<span class=\"tex\">1+1=2\\neq0</span>), y el núcleo tiene dimensión <span class=\"tex\">1</span>, no puede tener una base de dos vectores. (D) es falsa: <span class=\"tex\">(12;-3;4;3)</span> no cumple la tercera ecuación (<span class=\"tex\">-3-3=-6\\neq0</span>).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 11 · ej. 7</span>Considerá la transformación lineal <span class=\"tex\">T: \\mathbb{R}^4 \\to \\mathbb{R}^3</span>; <span class=\"tex\">T(x_1;x_2;x_3;x_4) = (x_1+x_2+2x_3+x_4;\\ x_1-2x_2+4x_4;\\ x_2-x_4)</span>. Indicá la única opción que muestra una base para el núcleo de <span class=\"tex\">T</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\{(0;0;0;0)\\}</span>",
   "<span class=\"tex\">\\{(-2;1;0);(-2;1;1);(1;0;1)\\}</span>",
   "<span class=\"tex\">\\{(1;1;0;-1);(-2;-2;2)\\}</span>",
   "<span class=\"tex\">\\{(-2;1;0;1)\\}</span>"
  ],
  "c": 3,
  "ex": "<p><b>Tipo 6 · base del núcleo</b></p><p>Planteamos <span class=\"tex\">T(\\vec x)=\\vec 0</span>: <span class=\"tex\">x_1+x_2+2x_3+x_4=0</span>, <span class=\"tex\">x_1-2x_2+4x_4=0</span>, <span class=\"tex\">x_2-x_4=0</span>. De la tercera, <span class=\"tex\">x_2=x_4</span>. De la segunda, <span class=\"tex\">x_1=2x_2-4x_4=-2x_4</span>. En la primera: <span class=\"tex\">-2x_4+x_4+2x_3+x_4=2x_3=0</span>, o sea <span class=\"tex\">x_3=0</span>. Queda <span class=\"tex\">x_4\\,(-2;1;0;1)</span>: <span class=\"tex\">\\operatorname{Nu}(T)=\\langle(-2;1;0;1)\\rangle</span>, de dimensión <span class=\"tex\">1</span>.</p>\n<p>La correcta es la <b>(D)</b>. (A) es falsa: el núcleo no es <span class=\"tex\">\\{\\vec 0\\}</span> (más incógnitas que ecuaciones). (B) es falsa: sus vectores tienen 3 coordenadas y el núcleo está en <span class=\"tex\">\\mathbb{R}^4</span>. (C) es falsa: <span class=\"tex\">(-2;-2;2)</span> tiene sólo 3 coordenadas, y <span class=\"tex\">(1;1;0;-1)</span> no cumple la tercera ecuación (<span class=\"tex\">1+1=2\\neq0</span>).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 3 · ej. 7</span>Considerá la transformación lineal <span class=\"tex\">T:\\mathbb{R}^4\\to\\mathbb{R}^3 : T(x_1;x_2;x_3;x_4)=(x_1+x_2+x_3+x_4;\\,x_1+3x_2+4x_4;\\,x_3-x_4)</span>. Indicá la única opción que muestra una base para núcleo de <span class=\"tex\">T</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\{(0;0;0;0)\\}</span>",
   "<span class=\"tex\">\\{(4;1;0);(1;3;0);(1;0;1)\\}</span>",
   "<span class=\"tex\">\\{(1;1;-1;-1);(-2;-2;2;2)\\}</span>",
   "<span class=\"tex\">\\{(-1;-1;1;1)\\}</span>"
  ],
  "c": 3,
  "ex": "<p><b>Tipo 6 · base del núcleo</b></p><p>Planteamos <span class=\"tex\">T(\\vec x)=\\vec 0</span>: <span class=\"tex\">x_1+x_2+x_3+x_4=0</span>, <span class=\"tex\">x_1+3x_2+4x_4=0</span>, <span class=\"tex\">x_3-x_4=0</span>. De la tercera, <span class=\"tex\">x_3=x_4</span>. De la segunda, <span class=\"tex\">x_1=-3x_2-4x_4</span>. En la primera: <span class=\"tex\">-3x_2-4x_4+x_2+x_4+x_4=-2x_2-2x_4=0</span>, o sea <span class=\"tex\">x_2=-x_4</span> y entonces <span class=\"tex\">x_1=3x_4-4x_4=-x_4</span>. Queda <span class=\"tex\">x_4\\,(-1;-1;1;1)</span>: <span class=\"tex\">\\operatorname{Nu}(T)=\\langle(-1;-1;1;1)\\rangle</span>.</p>\n<p>La correcta es la <b>(D)</b>. (A) es falsa: el núcleo no es <span class=\"tex\">\\{\\vec 0\\}</span>. (B) es falsa: sus vectores tienen 3 coordenadas y el núcleo está en <span class=\"tex\">\\mathbb{R}^4</span>. (C) es falsa: los dos vectores <span class=\"tex\">(1;1;-1;-1)</span> y <span class=\"tex\">(-2;-2;2;2)</span> pertenecen al núcleo, pero son múltiplos uno del otro: son linealmente dependientes y no forman una base.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 3 · ej. 8</span>Considerá <span class=\"tex\">T:\\mathbb{R}^3\\to\\mathbb{R}^3</span> dada por: <span class=\"tex\">T(x_1,x_2,x_3)=(3x_1+3x_2-2x_3;\\,-x_1+2x_2+2x_3;\\,x_1-2x_2+2x_3)</span>. Elegí la opción que muestra la dimensión del núcleo de <span class=\"tex\">T</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">0</span>",
   "<span class=\"tex\">1</span>",
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">3</span>"
  ],
  "c": 0,
  "ex": "<p><b>Tipo 7 · dimensión del núcleo</b></p><p>La matriz asociada es <span class=\"tex\">A=\\begin{pmatrix}3&amp;3&amp;-2\\\\-1&amp;2&amp;2\\\\1&amp;-2&amp;2\\end{pmatrix}</span> y su determinante es <span class=\"tex\">3(4+4)-3(-2-2)+(-2)(2-2)=24+12-0=36\\neq0</span>. Con determinante no nulo, <span class=\"tex\">A\\vec x=\\vec 0</span> sólo tiene la solución <span class=\"tex\">\\vec x=\\vec 0</span>: <span class=\"tex\">\\operatorname{Nu}(T)=\\{\\vec 0\\}</span> y su dimensión es <span class=\"tex\">0</span>. (También, por el teorema de la dimensión, <span class=\"tex\">\\operatorname{rg}(A)=3</span>, entonces <span class=\"tex\">\\dim\\operatorname{Nu}=3-3=0</span>.)</p>\n<p>La correcta es la <b>(A)</b>. (B), (C) y (D) son falsas: dimensión <span class=\"tex\">1</span>, <span class=\"tex\">2</span> o <span class=\"tex\">3</span> del núcleo requerirían rango <span class=\"tex\">2</span>, <span class=\"tex\">1</span> o <span class=\"tex\">0</span>, y el rango es <span class=\"tex\">3</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 5 · ej. 3</span>Dada la transformación <span class=\"tex\">T: \\mathbb{R}^3 \\to \\mathbb{R}^2</span> cuya expresión funcional es <span class=\"tex\">T(x_1,x_2,x_3) = (x_1+ax_2,\\ x_2+x_1)</span>, determiná cuál de las siguientes opciones corresponde al valor de <span class=\"tex\">a</span> para el cual se tiene <span class=\"tex\">\\operatorname{Nu}(T) = \\langle (1,-1,0),(0,0,1) \\rangle</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">0</span>",
   "<span class=\"tex\">1</span>",
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">3</span>"
  ],
  "c": 1,
  "ex": "<p><b>Tipo 8 · parámetro para un núcleo dado</b></p><p><span class=\"tex\">\\vec x\\in\\operatorname{Nu}(T)</span> cuando <span class=\"tex\">(x_1+ax_2,\\ x_2+x_1)=(0,0)</span>, es decir <span class=\"tex\">x_1+ax_2=0</span> y <span class=\"tex\">x_1+x_2=0</span>. Restando las dos: <span class=\"tex\">(a-1)x_2=0</span>.</p>\n<ul><li>Si <span class=\"tex\">a\\neq1</span>: <span class=\"tex\">x_2=0</span>, entonces <span class=\"tex\">x_1=0</span>, y <span class=\"tex\">x_3</span> es libre: <span class=\"tex\">\\operatorname{Nu}(T)=\\langle(0,0,1)\\rangle</span>, de dimensión <span class=\"tex\">1</span>.</li>\n<li>Si <span class=\"tex\">a=1</span>: las dos ecuaciones son la misma, <span class=\"tex\">x_1+x_2=0</span>, y quedan libres <span class=\"tex\">x_2</span> y <span class=\"tex\">x_3</span>: <span class=\"tex\">(x_1,x_2,x_3)=x_2(-1,1,0)+x_3(0,0,1)</span>, o sea <span class=\"tex\">\\operatorname{Nu}(T)=\\langle(1,-1,0),(0,0,1)\\rangle</span>, que es el pedido.</li></ul>\n<p>La correcta es la <b>(B)</b>: <span class=\"tex\">a=1</span>. (A) <span class=\"tex\">a=0</span>, (C) <span class=\"tex\">a=2</span> y (D) <span class=\"tex\">a=3</span> son falsas: con cualquiera de ellos <span class=\"tex\">a\\neq1</span> y el núcleo tiene dimensión <span class=\"tex\">1</span>, no <span class=\"tex\">2</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 4 · ej. 7</span>Considerá la transformación lineal <span class=\"tex\">T:\\mathbb{R}^4\\to\\mathbb{R}^3</span> con matriz: <span class=\"tex\">A_T=\\begin{pmatrix} -2 &amp; 0 &amp; 4 &amp; 6 \\\\ 0 &amp; 1 &amp; -1 &amp; 0 \\\\ 1 &amp; 2 &amp; 0 &amp; -3 \\end{pmatrix}</span>. Indicá la opción que muestra una base para la <span class=\"tex\">Im(T)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\{(-2;0;1);(0;1;2)\\}</span>",
   "<span class=\"tex\">\\{(-2;0;1);(0;1;2);(4;-1;0)\\}</span>",
   "<span class=\"tex\">\\{(-2;0;4;6);(0;-1;1;0);(1;2;0;-3)\\}</span>",
   "<span class=\"tex\">\\{(0;0;0)\\}</span>"
  ],
  "c": 1,
  "ex": "<p><b>Tipo 9 · base de la imagen a partir de la matriz</b></p><p>La imagen está generada por las columnas de <span class=\"tex\">A_T</span>: <span class=\"tex\">(-2;0;1)</span>, <span class=\"tex\">(0;1;2)</span>, <span class=\"tex\">(4;-1;0)</span> y <span class=\"tex\">(6;0;-3)</span>. La cuarta es <span class=\"tex\">-3\\,(-2;0;1)</span>, así que sobra. Veamos si las tres primeras son independientes:</p>\n<div class=\"tex\">\\det\\begin{pmatrix}-2&amp;0&amp;4\\\\0&amp;1&amp;-1\\\\1&amp;2&amp;0\\end{pmatrix}=-2(0+2)-0+4(0-1)=-4-4=-8\\neq0.</div>\n<p>Son tres vectores linealmente independientes en <span class=\"tex\">\\mathbb{R}^3</span>: forman una base, y entonces <span class=\"tex\">\\operatorname{Im}(T)=\\mathbb{R}^3</span>.</p>\n<p>La correcta es la <b>(B)</b>. (A) es falsa: tiene sólo dos vectores y la imagen tiene dimensión <span class=\"tex\">3</span>. (C) es falsa: usa las <b>filas</b> de la matriz, que son vectores de <span class=\"tex\">\\mathbb{R}^4</span>, y la imagen está en <span class=\"tex\">\\mathbb{R}^3</span>. (D) es falsa: la imagen no es <span class=\"tex\">\\{\\vec 0\\}</span>.</p>"
 }
]);

registerExercises('algebra-segundo-parcial', '5', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 4 · ej. 1</span>Considerá <span class=\"tex\">T:\\mathbb{R}^3\\to\\mathbb{R}^3</span>: <span class=\"tex\">T(x_1;x_2;x_3)=(x_1+x_2+x_3;x_1-x_2+2x_3;2x_1-x_2+x_3)</span>. Si <span class=\"tex\">C</span> representa el cubo unitario, elegí la opción que muestra el valor que indica el volumen de <span class=\"tex\">T(C)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "1",
   "4",
   "5",
   "-4"
  ],
  "c": 2,
  "ex": "<p><b>Tipo 1 · volumen de la imagen del cubo unitario</b></p><p>La matriz de <span class=\"tex\">T</span> tiene una fila por componente: <span class=\"tex\">A_T=\\begin{pmatrix}1&amp;1&amp;1\\\\1&amp;-1&amp;2\\\\2&amp;-1&amp;1\\end{pmatrix}</span>. Desarrollando por la primera fila:</p>\n<div class=\"tex\">\\det(A_T)=1\\begin{vmatrix}-1&amp;2\\\\-1&amp;1\\end{vmatrix}-1\\begin{vmatrix}1&amp;2\\\\2&amp;1\\end{vmatrix}+1\\begin{vmatrix}1&amp;-1\\\\2&amp;-1\\end{vmatrix}=1\\cdot1-(-3)+1\\cdot1=5.</div>\n<p>Entonces <span class=\"tex\">\\operatorname{Vol}(T(C))=|5|\\cdot1=5</span>.</p>\n<p>La correcta es la <b>(C)</b>. (A) <span class=\"tex\">1</span> es falsa: sería el volumen del cubo sin transformar. (B) <span class=\"tex\">4</span> es falsa: no coincide con el determinante. (D) <span class=\"tex\">-4</span> es falsa: un volumen no puede ser negativo, y además no es el determinante.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 1 · ej. 4</span>Considerá <span class=\"tex\">T:\\mathbb{R}^3\\to\\mathbb{R}^3</span>: <span class=\"tex\">T(x_1;x_2;x_3)=(x_1-x_3;x_1+x_2+2x_3;2x_1+x_2+x_3)</span>. Si <span class=\"tex\">C</span> representa el cubo unitario, elegí la opción que muestra el valor que indica el volumen de <span class=\"tex\">T(C)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">0</span>",
   "<span class=\"tex\">1</span>",
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">3</span>"
  ],
  "c": 0,
  "ex": "<p><b>Tipo 1 · volumen de la imagen del cubo unitario</b></p><p>La matriz de <span class=\"tex\">T</span> es <span class=\"tex\">A_T=\\begin{pmatrix}1&amp;0&amp;-1\\\\1&amp;1&amp;2\\\\2&amp;1&amp;1\\end{pmatrix}</span>. Desarrollando por la primera fila:</p>\n<div class=\"tex\">\\det(A_T)=1\\begin{vmatrix}1&amp;2\\\\1&amp;1\\end{vmatrix}-0+(-1)\\begin{vmatrix}1&amp;1\\\\2&amp;1\\end{vmatrix}=1\\cdot(-1)-1\\cdot(-1)=0.</div>\n<p>(Se ve también porque la tercera fila es la suma de las dos primeras.) El determinante es cero, así que la imagen del cubo queda aplastada en un plano y su volumen es <span class=\"tex\">0</span>.</p>\n<p>La correcta es la <b>(A)</b>. (B), (C) y (D) son falsas: <span class=\"tex\">1</span>, <span class=\"tex\">2</span> y <span class=\"tex\">3</span> requerirían un determinante de valor absoluto <span class=\"tex\">1</span>, <span class=\"tex\">2</span> o <span class=\"tex\">3</span>, y el determinante es <span class=\"tex\">0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 4 · ej. 8</span>Considerá la transformación lineal <span class=\"tex\">T:\\mathbb{R}^3\\to\\mathbb{R}^3</span> dada por <span class=\"tex\">T(x_1,x_2,x_3)=(x_1-3x_2+x_3;\\,x_1+x_2;\\,-x_1+3x_2-2x_3)</span>. Si <span class=\"tex\">C</span> representa el cubo unitario, elegí la opción que muestra el volumen de la imagen de <span class=\"tex\">C</span> por <span class=\"tex\">T</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">8</span>",
   "<span class=\"tex\">4</span>",
   "<span class=\"tex\">-4</span>",
   "<span class=\"tex\">-8</span>"
  ],
  "c": 1,
  "ex": "<p><b>Tipo 1 · volumen de la imagen del cubo unitario</b></p><p>La matriz de <span class=\"tex\">T</span> es <span class=\"tex\">A_T=\\begin{pmatrix}1&amp;-3&amp;1\\\\1&amp;1&amp;0\\\\-1&amp;3&amp;-2\\end{pmatrix}</span>. Desarrollando por la segunda fila (signos <span class=\"tex\">-,+,-</span>):</p>\n<div class=\"tex\">\\det(A_T)=-1\\begin{vmatrix}-3&amp;1\\\\3&amp;-2\\end{vmatrix}+1\\begin{vmatrix}1&amp;1\\\\-1&amp;-2\\end{vmatrix}-0=-1(6-3)+1(-2+1)=-3-1=-4.</div>\n<p>El volumen es el valor absoluto: <span class=\"tex\">\\operatorname{Vol}(T(C))=|-4|\\cdot1=4</span>.</p>\n<p>La correcta es la <b>(B)</b>. (A) <span class=\"tex\">8</span> es falsa: no coincide con <span class=\"tex\">|\\det|</span>. (C) <span class=\"tex\">-4</span> es falsa: es el determinante, pero un volumen no puede ser negativo. (D) <span class=\"tex\">-8</span> es falsa: negativo y sin relación con el determinante.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 4 · ej. 4b</span>Considerá las transformaciones lineales <span class=\"tex\">T_1:\\mathbb{R}^2\\to\\mathbb{R}^2</span> y <span class=\"tex\">T_2:\\mathbb{R}^2\\to\\mathbb{R}^2</span> donde: <span class=\"tex\">M_{T_1}=\\begin{pmatrix} -\\frac{1}{8} &amp; \\frac{3}{16} \\\\ \\frac{1}{4} &amp; \\frac{1}{8} \\end{pmatrix}</span> y, <span class=\"tex\">T_2(x_1;x_2)=(-2x_1+3x_2;4x_1+2x_2)</span>. Indicá entre las opciones, la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">T_1</span> y <span class=\"tex\">T_2</span> tienen la misma expresión matricial.",
   "La matriz de <span class=\"tex\">T_2\\circ T_1</span> es la matriz identidad.",
   "La matriz de <span class=\"tex\">T_1\\circ T_2</span> es la matriz nula.",
   "La matriz de <span class=\"tex\">T_1</span> es la traspuesta de la matriz de <span class=\"tex\">T_2</span>."
  ],
  "c": 1,
  "ex": "<p><b>Tipo 2 · composición de dos transformaciones de <span class=\"tex\">\\mathbb{R}^2</span></b></p><p><span class=\"tex\">M_{T_1}=\\begin{pmatrix}-\\frac18&amp;\\frac3{16}\\\\\\frac14&amp;\\frac18\\end{pmatrix}</span>. Pasamos <span class=\"tex\">T_2(x_1;x_2)=(-2x_1+3x_2;\\,4x_1+2x_2)</span> a matriz: <span class=\"tex\">M_{T_2}=\\begin{pmatrix}-2&amp;3\\\\4&amp;2\\end{pmatrix}</span>. Calculamos las dos composiciones:</p>\n<div class=\"tex\">M_{T_2\\circ T_1}=M_{T_2}M_{T_1}=\\begin{pmatrix}-2\\cdot(-\\frac18)+3\\cdot\\frac14&amp;-2\\cdot\\frac3{16}+3\\cdot\\frac18\\\\4\\cdot(-\\frac18)+2\\cdot\\frac14&amp;4\\cdot\\frac3{16}+2\\cdot\\frac18\\end{pmatrix}=\\begin{pmatrix}1&amp;0\\\\0&amp;1\\end{pmatrix}.</div>\n<p>Es la identidad: <span class=\"tex\">M_{T_1}</span> y <span class=\"tex\">M_{T_2}</span> son inversas una de otra, y por eso también <span class=\"tex\">M_{T_1}M_{T_2}=I</span>.</p>\n<p>La correcta es la <b>(B)</b>: la matriz de <span class=\"tex\">T_2\\circ T_1</span> es la identidad. (A) es falsa: las matrices son distintas (<span class=\"tex\">M_{T_2}</span> tiene entradas enteras). (C) es falsa: <span class=\"tex\">M_{T_1}M_{T_2}=I</span>, no la matriz nula. (D) es falsa: la traspuesta de <span class=\"tex\">M_{T_2}</span> es <span class=\"tex\">\\begin{pmatrix}-2&amp;4\\\\3&amp;2\\end{pmatrix}</span>, que no es <span class=\"tex\">M_{T_1}</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 9 · ej. 4</span>Considerá las transformaciones lineales <span class=\"tex\">T_1:\\mathbb{R}^2\\to\\mathbb{R}^2</span> y <span class=\"tex\">T_2:\\mathbb{R}^2\\to\\mathbb{R}^2</span> donde: <span class=\"tex\">M_{T_1}=\\begin{pmatrix} 10 &amp; -15 \\\\ 2 &amp; -3 \\end{pmatrix}</span> y, <span class=\"tex\">T_2(x_1;x_2;x_3)=(-21x_1+3x_2;-14x_1+2x_2)</span>. Indicá entre las opciones, la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">T_1</span> y <span class=\"tex\">T_2</span> tienen la misma expresión matricial.",
   "La matriz de <span class=\"tex\">T_2\\circ T_1</span> es la matriz identidad.",
   "La matriz de <span class=\"tex\">T_1\\circ T_2</span> es la matriz nula.",
   "La matriz de <span class=\"tex\">T_1</span> es la inversa de la matriz de <span class=\"tex\">T_2</span>."
  ],
  "c": 2,
  "ex": "<p><b>Tipo 2 · composición de dos transformaciones de <span class=\"tex\">\\mathbb{R}^2</span></b></p><p><span class=\"tex\">M_{T_1}=\\begin{pmatrix}10&amp;-15\\\\2&amp;-3\\end{pmatrix}</span>. Pasamos <span class=\"tex\">T_2(x_1;x_2)=(-21x_1+3x_2;\\,-14x_1+2x_2)</span> a matriz (el enunciado escribe <span class=\"tex\">T_2(x_1;x_2;x_3)</span>, pero <span class=\"tex\">T_2</span> va de <span class=\"tex\">\\mathbb{R}^2</span> en <span class=\"tex\">\\mathbb{R}^2</span> y sólo usa <span class=\"tex\">x_1</span> y <span class=\"tex\">x_2</span>: es un error de tipeo del examen): <span class=\"tex\">M_{T_2}=\\begin{pmatrix}-21&amp;3\\\\-14&amp;2\\end{pmatrix}</span>. Calculamos las dos composiciones:</p>\n<div class=\"tex\">M_{T_1\\circ T_2}=M_{T_1}M_{T_2}=\\begin{pmatrix}-210+210&amp;30-30\\\\-42+42&amp;6-6\\end{pmatrix}=\\begin{pmatrix}0&amp;0\\\\0&amp;0\\end{pmatrix},\\qquad M_{T_2\\circ T_1}=M_{T_2}M_{T_1}=\\begin{pmatrix}-204&amp;306\\\\-136&amp;204\\end{pmatrix}.</div>\n<p>La correcta es la <b>(C)</b>: la matriz de <span class=\"tex\">T_1\\circ T_2</span> es la nula. (A) es falsa: las matrices son distintas. (B) es falsa: <span class=\"tex\">M_{T_2\\circ T_1}</span> no es la identidad. (D) es falsa: <span class=\"tex\">\\det(M_{T_1})=-30+30=0</span>, así que <span class=\"tex\">M_{T_1}</span> no es inversible y no puede ser inversa de nada.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 12 · ej. 8</span>Considerá las transformaciones lineales <span class=\"tex\">T_1: \\mathbb{R}^2 \\to \\mathbb{R}^2</span> y <span class=\"tex\">T_2: \\mathbb{R}^2 \\to \\mathbb{R}^2</span> donde: <span class=\"tex\">M_{T_1} = \\begin{pmatrix} -\\frac{1}{8} &amp; \\frac{3}{16} \\\\ \\frac{1}{4} &amp; \\frac{1}{8} \\end{pmatrix}</span> y, <span class=\"tex\">T_2(x_1;x_2) = (-2x_1+3x_2;\\ 4x_1+2x_2)</span>. Indicá entre las opciones, la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">T_1</span> y <span class=\"tex\">T_2</span> tienen la misma expresión matricial.",
   "La matriz de <span class=\"tex\">T_2 \\circ T_1</span> es la matriz identidad.",
   "La matriz de <span class=\"tex\">T_1 \\circ T_2</span> es la matriz nula.",
   "La matriz de <span class=\"tex\">T_1</span> es la traspuesta de la matriz de <span class=\"tex\">T_2</span>."
  ],
  "c": 1,
  "ex": "<p><b>Tipo 2 · composición de dos transformaciones de <span class=\"tex\">\\mathbb{R}^2</span></b></p><p><span class=\"tex\">M_{T_1}=\\begin{pmatrix}-\\frac18&amp;\\frac3{16}\\\\\\frac14&amp;\\frac18\\end{pmatrix}</span>. Pasamos <span class=\"tex\">T_2(x_1;x_2)=(-2x_1+3x_2;\\,4x_1+2x_2)</span> a matriz: <span class=\"tex\">M_{T_2}=\\begin{pmatrix}-2&amp;3\\\\4&amp;2\\end{pmatrix}</span>. Calculamos las dos composiciones:</p>\n<div class=\"tex\">M_{T_2\\circ T_1}=M_{T_2}M_{T_1}=\\begin{pmatrix}-2\\cdot(-\\frac18)+3\\cdot\\frac14&amp;-2\\cdot\\frac3{16}+3\\cdot\\frac18\\\\4\\cdot(-\\frac18)+2\\cdot\\frac14&amp;4\\cdot\\frac3{16}+2\\cdot\\frac18\\end{pmatrix}=\\begin{pmatrix}1&amp;0\\\\0&amp;1\\end{pmatrix}.</div>\n<p>Es la identidad: <span class=\"tex\">M_{T_1}</span> y <span class=\"tex\">M_{T_2}</span> son inversas una de otra, y por eso también <span class=\"tex\">M_{T_1}M_{T_2}=I</span>.</p>\n<p>La correcta es la <b>(B)</b>: la matriz de <span class=\"tex\">T_2\\circ T_1</span> es la identidad. (A) es falsa: las matrices son distintas (<span class=\"tex\">M_{T_2}</span> tiene entradas enteras). (C) es falsa: <span class=\"tex\">M_{T_1}M_{T_2}=I</span>, no la matriz nula. (D) es falsa: la traspuesta de <span class=\"tex\">M_{T_2}</span> es <span class=\"tex\">\\begin{pmatrix}-2&amp;4\\\\3&amp;2\\end{pmatrix}</span>, que no es <span class=\"tex\">M_{T_1}</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 11 · ej. 8</span>Considerá las transformaciones lineales <span class=\"tex\">T_1: \\mathbb{R}^2 \\to \\mathbb{R}^2</span> y <span class=\"tex\">T_2: \\mathbb{R}^2 \\to \\mathbb{R}^2</span> donde: <span class=\"tex\">M_{T_1} = \\begin{pmatrix} 10 &amp; -15 \\\\ 2 &amp; -3 \\end{pmatrix}</span> y, <span class=\"tex\">T_2(x_1;x_2;x_3) = (-21x_1+3x_2;\\ -14x_1+2x_2)</span>. Indicá entre las opciones, la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">T_1</span> y <span class=\"tex\">T_2</span> tienen la misma expresión matricial.",
   "La matriz de <span class=\"tex\">T_2 \\circ T_1</span> es la matriz identidad.",
   "La matriz de <span class=\"tex\">T_1 \\circ T_2</span> es la matriz nula.",
   "La matriz de <span class=\"tex\">T_1</span> es la inversa de la matriz de <span class=\"tex\">T_2</span>."
  ],
  "c": 2,
  "ex": "<p><b>Tipo 2 · composición de dos transformaciones de <span class=\"tex\">\\mathbb{R}^2</span></b></p><p><span class=\"tex\">M_{T_1}=\\begin{pmatrix}10&amp;-15\\\\2&amp;-3\\end{pmatrix}</span>. Pasamos <span class=\"tex\">T_2(x_1;x_2)=(-21x_1+3x_2;\\,-14x_1+2x_2)</span> a matriz (el enunciado escribe <span class=\"tex\">T_2(x_1;x_2;x_3)</span>, pero <span class=\"tex\">T_2</span> va de <span class=\"tex\">\\mathbb{R}^2</span> en <span class=\"tex\">\\mathbb{R}^2</span> y sólo usa <span class=\"tex\">x_1</span> y <span class=\"tex\">x_2</span>: es un error de tipeo del examen): <span class=\"tex\">M_{T_2}=\\begin{pmatrix}-21&amp;3\\\\-14&amp;2\\end{pmatrix}</span>. Calculamos las dos composiciones:</p>\n<div class=\"tex\">M_{T_1\\circ T_2}=M_{T_1}M_{T_2}=\\begin{pmatrix}-210+210&amp;30-30\\\\-42+42&amp;6-6\\end{pmatrix}=\\begin{pmatrix}0&amp;0\\\\0&amp;0\\end{pmatrix},\\qquad M_{T_2\\circ T_1}=M_{T_2}M_{T_1}=\\begin{pmatrix}-204&amp;306\\\\-136&amp;204\\end{pmatrix}.</div>\n<p>La correcta es la <b>(C)</b>: la matriz de <span class=\"tex\">T_1\\circ T_2</span> es la nula. (A) es falsa: las matrices son distintas. (B) es falsa: <span class=\"tex\">M_{T_2\\circ T_1}</span> no es la identidad. (D) es falsa: <span class=\"tex\">\\det(M_{T_1})=-30+30=0</span>, así que <span class=\"tex\">M_{T_1}</span> no es inversible y no puede ser inversa de nada.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 4</span>Considerá la transformación lineal <span class=\"tex\">T_1:\\mathbb{R}^3\\to\\mathbb{R}^3</span>, una simetría respecto al plano <span class=\"tex\">xy</span>. <span class=\"tex\">T_2</span> es una rotación de <span class=\"tex\">\\mathbb{R}^3</span> de ángulo <span class=\"tex\">\\frac{\\pi}{3}</span> en sentido contrario a las agujas del reloj respecto del eje <span class=\"tex\">x</span>. Indica cuál es la expresión matricial de la transformación lineal <span class=\"tex\">T_2\\circ T_1</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; 1/2 &amp; \\sqrt{3}/2 \\\\ 0 &amp; \\sqrt{3}/2 &amp; -1/2 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; -\\sqrt{2}/2 &amp; -\\sqrt{2}/2 \\\\ 0 &amp; -\\sqrt{2}/2 &amp; \\sqrt{2}/2 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; 1/2 &amp; -\\sqrt{3}/2 \\\\ 0 &amp; \\sqrt{3}/2 &amp; 1/2 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; 1 &amp; 0 \\\\ 0 &amp; 0 &amp; -1 \\end{pmatrix}</span>"
  ],
  "c": 0,
  "ex": "<p><b>Tipo 3 · simetría y rotación en <span class=\"tex\">\\mathbb{R}^3</span></b></p><p>La simetría respecto del plano <span class=\"tex\">xy</span> es <span class=\"tex\">T_1(x;y;z)=(x;y;-z)</span>, con matriz <span class=\"tex\">S=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;1&amp;0\\\\0&amp;0&amp;-1\\end{pmatrix}</span>. La rotación de ángulo <span class=\"tex\">\\frac\\pi3</span> respecto del eje <span class=\"tex\">x</span> tiene matriz <span class=\"tex\">R=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;\\frac12&amp;-\\frac{\\sqrt3}2\\\\0&amp;\\frac{\\sqrt3}2&amp;\\frac12\\end{pmatrix}</span>. Como <span class=\"tex\">T_1</span> actúa primero:</p>\n<div class=\"tex\">M_{T_2\\circ T_1}=R\\cdot S=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;\\frac12&amp;-\\frac{\\sqrt3}2\\\\0&amp;\\frac{\\sqrt3}2&amp;\\frac12\\end{pmatrix}\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;1&amp;0\\\\0&amp;0&amp;-1\\end{pmatrix}=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;\\frac12&amp;\\frac{\\sqrt3}2\\\\0&amp;\\frac{\\sqrt3}2&amp;-\\frac12\\end{pmatrix}</div>\n<p>(multiplicar por <span class=\"tex\">S</span> a la derecha cambia el signo de la tercera columna de <span class=\"tex\">R</span>).</p>\n<p>La correcta es la <b>(A)</b>. (B) es falsa: usa <span class=\"tex\">\\frac{\\sqrt2}2</span>, que corresponde a <span class=\"tex\">\\frac\\pi4</span>, no a <span class=\"tex\">\\frac\\pi3</span>. (C) es falsa: es <span class=\"tex\">R</span> sola, falta la simetría. (D) es falsa: es <span class=\"tex\">S</span> sola, falta la rotación.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 1 · ej. 4</span>Considerá la transformación lineal <span class=\"tex\">T_1:\\mathbb{R}^3\\to\\mathbb{R}^3</span>, una simetría respecto al plano <span class=\"tex\">xz</span>. <span class=\"tex\">T_2</span> es una rotación de <span class=\"tex\">\\mathbb{R}^3</span> de ángulo <span class=\"tex\">\\frac{\\pi}{4}</span> en sentido contrario a las agujas del reloj respecto del eje <span class=\"tex\">x</span>. Indicá cuál es la expresión matricial de la transformación lineal <span class=\"tex\">T_2\\circ T_1</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; -1 &amp; 0 \\\\ 0 &amp; 0 &amp; 1 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; -\\sqrt{2}/2 &amp; -\\sqrt{2}/2 \\\\ 0 &amp; -\\sqrt{2}/2 &amp; \\sqrt{2}/2 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; \\sqrt{2}/2 &amp; -\\sqrt{2}/2 \\\\ 0 &amp; \\sqrt{2}/2 &amp; \\sqrt{2}/2 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 1 \\\\ 0 &amp; \\sqrt{2}/2 &amp; \\sqrt{2}/2 \\\\ 0 &amp; \\sqrt{2}/2 &amp; -\\sqrt{2}/2 \\end{pmatrix}</span>"
  ],
  "c": 1,
  "ex": "<p><b>Tipo 3 · simetría y rotación en <span class=\"tex\">\\mathbb{R}^3</span></b></p><p>La simetría respecto del plano <span class=\"tex\">xz</span> es <span class=\"tex\">T_1(x;y;z)=(x;-y;z)</span>, con matriz <span class=\"tex\">S=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;-1&amp;0\\\\0&amp;0&amp;1\\end{pmatrix}</span>. La rotación de ángulo <span class=\"tex\">\\frac\\pi4</span> respecto del eje <span class=\"tex\">x</span> tiene matriz <span class=\"tex\">R=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;\\frac{\\sqrt2}2&amp;-\\frac{\\sqrt2}2\\\\0&amp;\\frac{\\sqrt2}2&amp;\\frac{\\sqrt2}2\\end{pmatrix}</span>. Como <span class=\"tex\">T_1</span> actúa primero:</p>\n<div class=\"tex\">M_{T_2\\circ T_1}=R\\cdot S=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;-\\frac{\\sqrt2}2&amp;-\\frac{\\sqrt2}2\\\\0&amp;-\\frac{\\sqrt2}2&amp;\\frac{\\sqrt2}2\\end{pmatrix}</div>\n<p>(multiplicar por <span class=\"tex\">S</span> a la derecha cambia el signo de la segunda columna de <span class=\"tex\">R</span>).</p>\n<p>La correcta es la <b>(B)</b>. (A) es falsa: es <span class=\"tex\">S</span> sola, falta la rotación. (C) es falsa: es <span class=\"tex\">R</span> sola, falta la simetría. (D) es falsa: tiene un <span class=\"tex\">1</span> en la posición <span class=\"tex\">(1,3)</span>, que no aparece en ninguna de las dos matrices ni en su producto. Fijate también que el orden importa: <span class=\"tex\">S\\cdot R</span> cambiaría el signo de una <b>fila</b> y daría otra matriz.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 5 · ej. 4</span>Considerá las transformaciones del plano <span class=\"tex\">T</span> y <span class=\"tex\">T'</span> que verifican las siguientes condiciones: ambas son dilataciones, <span class=\"tex\">T</span> de factor <span class=\"tex\">2</span> mientras que <span class=\"tex\">T'</span> lo es de factor <span class=\"tex\">k \\in \\mathbb{R}_{&gt;0}</span>, y cumplen que el determinante de la matriz asociada a <span class=\"tex\">T' \\circ T</span> es <span class=\"tex\">64</span>. Indicá cuál es el valor de <span class=\"tex\">k</span> para el cual se verifican todas las condiciones mencionadas. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">k=-4</span>",
   "<span class=\"tex\">k=1</span>",
   "<span class=\"tex\">k=4</span>",
   "<span class=\"tex\">k=16</span>"
  ],
  "c": 2,
  "ex": "<p><b>Tipo 4 · dilatación, homotecia y traslación</b></p><p>Las matrices son <span class=\"tex\">T=\\begin{pmatrix}2&amp;0\\\\0&amp;2\\end{pmatrix}</span> y <span class=\"tex\">T'=\\begin{pmatrix}k&amp;0\\\\0&amp;k\\end{pmatrix}</span>, y <span class=\"tex\">T'\\circ T=\\begin{pmatrix}2k&amp;0\\\\0&amp;2k\\end{pmatrix}</span>. Su determinante es <span class=\"tex\">(2k)^2=4k^2</span>. Igualamos a <span class=\"tex\">64</span>: <span class=\"tex\">4k^2=64</span>, entonces <span class=\"tex\">k^2=16</span> y <span class=\"tex\">k=\\pm4</span>. Como <span class=\"tex\">k&gt;0</span> (dato del enunciado), <span class=\"tex\">k=4</span>.</p>\n<p>La correcta es la <b>(C)</b>. (A) <span class=\"tex\">k=-4</span> es falsa: cumpliría <span class=\"tex\">4k^2=64</span> pero el enunciado pide <span class=\"tex\">k&gt;0</span>. (B) <span class=\"tex\">k=1</span> es falsa: daría <span class=\"tex\">4\\ne64</span>. (D) <span class=\"tex\">k=16</span> es falsa: daría <span class=\"tex\">4\\cdot256=1024</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 3 · ej. 8</span>Considerá las transformaciones del plano <span class=\"tex\">T</span> y <span class=\"tex\">T'</span> que verifican las siguiente condiciones: <span class=\"tex\">T</span> es una traslación, <span class=\"tex\">T'</span> es una homotecia de factor <span class=\"tex\">k \\in \\mathbb{R}_{&gt;1}</span>, al aplicar <span class=\"tex\">T \\circ T'</span> el círculo de centro <span class=\"tex\">(0,0)</span> y radio <span class=\"tex\">1</span> es transformado en el círculo de centro <span class=\"tex\">(1,1)</span> y radio <span class=\"tex\">2</span>. Indicá cuál es el valor de <span class=\"tex\">k</span> para el cual se verifican todas las condiciones mencionadas. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">k=0</span>",
   "<span class=\"tex\">k=1</span>",
   "<span class=\"tex\">k=2</span>",
   "<span class=\"tex\">k=3</span>"
  ],
  "c": 2,
  "ex": "<p><b>Tipo 4 · dilatación, homotecia y traslación</b></p><p><span class=\"tex\">T\\circ T'</span> aplica primero la homotecia <span class=\"tex\">T'</span> de factor <span class=\"tex\">k</span> y después la traslación <span class=\"tex\">T</span>. La homotecia con centro en el origen deja el centro <span class=\"tex\">(0,0)</span> donde está y multiplica el radio: el círculo pasa a tener radio <span class=\"tex\">k\\cdot1=k</span>. La traslación no cambia el radio, sólo mueve el centro de <span class=\"tex\">(0,0)</span> a <span class=\"tex\">(1,1)</span>.</p>\n<p>El círculo final tiene radio <span class=\"tex\">2</span>, así que <span class=\"tex\">k=2</span> (y se cumple <span class=\"tex\">k&gt;1</span>).</p>\n<p>La correcta es la <b>(C)</b>. (A) <span class=\"tex\">k=0</span> es falsa: colapsaría el círculo a un punto (y no cumple <span class=\"tex\">k&gt;1</span>). (B) <span class=\"tex\">k=1</span> es falsa: no cumple <span class=\"tex\">k&gt;1</span> y dejaría el radio en <span class=\"tex\">1</span>. (D) <span class=\"tex\">k=3</span> es falsa: el radio final sería <span class=\"tex\">3</span>, no <span class=\"tex\">2</span>.</p>"
 }
]);

registerExercises('algebra-segundo-parcial', '6', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 6</span>Considerá los complejos <span class=\"tex\">z_1=4-6i</span> y <span class=\"tex\">z_2=-2+3i</span>. Elegí la opción que muestra el módulo del complejo <span class=\"tex\">\\dfrac{(z_1)^2}{(z_2)^3}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\frac{16}{13}</span>",
   "<span class=\"tex\">\\frac{20}{13}</span>",
   "<span class=\"tex\">\\frac{4\\sqrt{13}}{13}</span>",
   "<span class=\"tex\">4\\sqrt{13}</span>"
  ],
  "c": 2,
  "ex": "<p>Para el módulo no hace falta calcular las potencias ni el cociente: <span class=\"tex\">\\left|\\dfrac{z_1^2}{z_2^3}\\right|=\\dfrac{|z_1|^2}{|z_2|^3}</span>.</p><p><span class=\"tex\">|z_1|=\\sqrt{16+36}=\\sqrt{52}=2\\sqrt{13}</span> y <span class=\"tex\">|z_2|=\\sqrt{4+9}=\\sqrt{13}</span>. Entonces <span class=\"tex\">|z_1|^2=52</span> y <span class=\"tex\">|z_2|^3=13\\sqrt{13}</span>, y el módulo es <span class=\"tex\">\\dfrac{52}{13\\sqrt{13}}=\\dfrac{4}{\\sqrt{13}}=\\dfrac{4\\sqrt{13}}{13}</span> (aprox. <span class=\"tex\">1{,}11</span>). La correcta es la (C).</p><p>(A) <span class=\"tex\">\\frac{16}{13}\\approx 1{,}23</span> y (B) <span class=\"tex\">\\frac{20}{13}\\approx 1{,}54</span> no coinciden con <span class=\"tex\">1{,}11</span>. (D) <span class=\"tex\">4\\sqrt{13}\\approx 14{,}4</span> es lo que sale si se divide por <span class=\"tex\">|z_2|</span> en lugar de <span class=\"tex\">|z_2|^3</span> (es <span class=\"tex\">52/\\sqrt{13}</span>).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 5 · ej. 6</span>Considerá los complejos <span class=\"tex\">z_1=-6+4i</span> y <span class=\"tex\">z_2=3-2i</span>. Elegí la opción que muestra el módulo del complejo <span class=\"tex\">\\dfrac{(z_1)^3}{(z_2)^2}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">8\\sqrt{13}</span>",
   "<span class=\"tex\">64</span>",
   "<span class=\"tex\">\\sqrt{104}</span>",
   "<span class=\"tex\">832</span>"
  ],
  "c": 0,
  "ex": "<p>Igual que antes: <span class=\"tex\">\\left|\\dfrac{z_1^3}{z_2^2}\\right|=\\dfrac{|z_1|^3}{|z_2|^2}</span>. Acá <span class=\"tex\">|z_1|=\\sqrt{36+16}=2\\sqrt{13}</span> y <span class=\"tex\">|z_2|=\\sqrt{9+4}=\\sqrt{13}</span>.</p><p><span class=\"tex\">|z_1|^3=52\\cdot 2\\sqrt{13}=104\\sqrt{13}</span> y <span class=\"tex\">|z_2|^2=13</span>, así que el módulo es <span class=\"tex\">\\dfrac{104\\sqrt{13}}{13}=8\\sqrt{13}</span>. La correcta es la (A).</p><p>(B) <span class=\"tex\">64</span> y (C) <span class=\"tex\">\\sqrt{104}\\approx 10{,}2</span> no salen de la cuenta (<span class=\"tex\">8\\sqrt{13}\\approx 28{,}8</span>). (D) <span class=\"tex\">832=64\\cdot 13=(8\\sqrt{13})^2</span> es el cuadrado del módulo, no el módulo.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 4 · ej. 3</span>Considerá los complejos <span class=\"tex\">w_1=3e^{\\frac{5\\pi}{4}i}</span> y <span class=\"tex\">w_2=\\dfrac{5}{7}+\\dfrac{5\\sqrt{3}}{7}i</span>. Elegí la opción que muestra el argumento del complejo <span class=\"tex\">w_1\\cdot w_2</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\frac{12\\pi}{5}</span>",
   "<span class=\"tex\">\\frac{12\\pi}{19}</span>",
   "<span class=\"tex\">\\frac{19\\pi}{12}</span>",
   "<span class=\"tex\">\\frac{5\\pi}{12}</span>"
  ],
  "c": 2,
  "ex": "<p>Al multiplicar, los argumentos se suman. <span class=\"tex\">w_1=3e^{\\frac{5\\pi}{4}i}</span> ya trae su argumento: <span class=\"tex\">\\frac{5\\pi}{4}</span>.</p><p><span class=\"tex\">w_2=\\frac57+\\frac{5\\sqrt{3}}{7}i</span> está en el primer cuadrante (partes real e imaginaria positivas) y <span class=\"tex\">\\tan\\alpha=\\dfrac{5\\sqrt{3}/7}{5/7}=\\sqrt{3}</span>, entonces <span class=\"tex\">\\alpha_2=\\frac{\\pi}{3}</span>.</p><p><span class=\"tex\">\\arg(w_1w_2)=\\frac{5\\pi}{4}+\\frac{\\pi}{3}=\\frac{15\\pi+4\\pi}{12}=\\frac{19\\pi}{12}</span>, que es la (C).</p><p>(A) <span class=\"tex\">\\frac{12\\pi}{5}</span> es mayor que <span class=\"tex\">2\\pi</span> y (B) <span class=\"tex\">\\frac{12\\pi}{19}</span> sale de dar vuelta la fracción. (D) <span class=\"tex\">\\frac{5\\pi}{12}</span> no es ni la suma ni la resta de los argumentos (la resta daría <span class=\"tex\">\\frac{11\\pi}{12}</span>).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 1 · ej. 6</span>Considerá los complejos <span class=\"tex\">z_1=\\dfrac{3}{2}+\\dfrac{3\\sqrt{3}}{2}i</span> y <span class=\"tex\">z_2=4e^{\\frac{3\\pi}{4}i}</span>. Elegí la opción que muestra el argumento del complejo <span class=\"tex\">z_1\\cdot z_2</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\frac{13\\pi}{12}</span>",
   "<span class=\"tex\">\\frac{12\\pi}{13}</span>",
   "<span class=\"tex\">\\frac{\\pi}{4}</span>",
   "<span class=\"tex\">\\frac{4\\pi}{7}</span>"
  ],
  "c": 0,
  "ex": "<p><span class=\"tex\">z_1=\\frac32+\\frac{3\\sqrt{3}}{2}i</span> está en el primer cuadrante y <span class=\"tex\">\\tan\\alpha_1=\\dfrac{3\\sqrt3/2}{3/2}=\\sqrt3</span>, así que <span class=\"tex\">\\alpha_1=\\frac{\\pi}{3}</span>. El de <span class=\"tex\">z_2=4e^{\\frac{3\\pi}{4}i}</span> es dato: <span class=\"tex\">\\frac{3\\pi}{4}</span>.</p><p>El argumento del producto es la suma: <span class=\"tex\">\\frac{\\pi}{3}+\\frac{3\\pi}{4}=\\frac{4\\pi+9\\pi}{12}=\\frac{13\\pi}{12}</span>. La correcta es la (A).</p><p>(B) <span class=\"tex\">\\frac{12\\pi}{13}</span> es la fracción dada vuelta. (C) <span class=\"tex\">\\frac{\\pi}{4}</span> y (D) <span class=\"tex\">\\frac{4\\pi}{7}</span> no salen de sumar ni de restar los argumentos (la resta daría <span class=\"tex\">\\frac{5\\pi}{12}</span>).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 3 · ej. 2</span>Indicá la opción que muestra el módulo y argumento del número complejo <span class=\"tex\">z = \\dfrac{i^6 \\cdot (3-3i)^5}{\\operatorname{Re}(-9+i) \\cdot (9-9i)}</span> <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">|z| = 12</span> y <span class=\"tex\">\\arg(z) = \\pi</span>",
   "<span class=\"tex\">|z| = 12</span> y <span class=\"tex\">\\arg(z) = \\frac{\\pi}{2}</span>",
   "<span class=\"tex\">|z| = 24</span> y <span class=\"tex\">\\arg(z) = \\pi</span>",
   "<span class=\"tex\">|z| = \\frac{1}{81}</span> y <span class=\"tex\">\\arg(z) = \\pi</span>"
  ],
  "c": 0,
  "ex": "<p>Calculo <span class=\"tex\">z</span> completo, porque así se ven módulo y argumento juntos. <span class=\"tex\">i^6=(i^2)^3=-1</span> y <span class=\"tex\">\\operatorname{Re}(-9+i)=-9</span>.</p><p><span class=\"tex\">(3-3i)^2=9-18i+9i^2=-18i</span>; <span class=\"tex\">(3-3i)^4=(-18i)^2=-324</span>; <span class=\"tex\">(3-3i)^5=-324(3-3i)=-972+972i</span>. El numerador es <span class=\"tex\">(-1)(-972+972i)=972(1-i)</span>. El denominador es <span class=\"tex\">(-9)(9-9i)=-81(1-i)</span>.</p><p>Entonces <span class=\"tex\">z=\\dfrac{972(1-i)}{-81(1-i)}=-12</span>, con <span class=\"tex\">|z|=12</span> y <span class=\"tex\">\\arg(z)=\\pi</span> (está sobre el semieje real negativo). La correcta es la (A).</p><p>(B) tiene el módulo bien pero <span class=\"tex\">\\arg=\\frac{\\pi}{2}</span> pondría a <span class=\"tex\">z</span> sobre el eje imaginario. (C) <span class=\"tex\">|z|=24</span> y (D) <span class=\"tex\">|z|=\\frac{1}{81}</span> tienen el módulo mal: <span class=\"tex\">|z|=\\frac{|i|^6|3-3i|^5}{9\\cdot|9-9i|}=\\frac{(3\\sqrt2)^5}{9\\cdot 9\\sqrt2}=\\frac{972\\sqrt2}{81\\sqrt2}=12</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 4 · ej. 1</span>Considerá los complejos: <span class=\"tex\">z_1=-10+20i</span>, <span class=\"tex\">z_2=10\\cdot e^{\\frac{3\\pi}{2}i}</span> y <span class=\"tex\">z_3=-\\frac{1}{4}+\\frac{\\sqrt{3}}{4}i</span>. Si <span class=\"tex\">w=\\frac{z_1+10i}{\\overline{z_3}\\cdot i^9\\cdot z_2}</span>, indicá la única opción que muestra el módulo de <span class=\"tex\">w</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">2\\sqrt{10}</span>",
   "<span class=\"tex\">\\sqrt{20}</span>",
   "<span class=\"tex\">\\sqrt{5}</span>",
   "<span class=\"tex\">\\frac{\\sqrt{10}}{2}</span>"
  ],
  "c": 0,
  "ex": "<p>Sólo se pide el módulo, así que uso <span class=\"tex\">|w|=\\dfrac{|z_1+10i|}{|\\overline{z_3}|\\cdot|i^9|\\cdot|z_2|}</span>.</p><p>Numerador: <span class=\"tex\">z_1+10i=-10+30i</span>, de módulo <span class=\"tex\">\\sqrt{100+900}=10\\sqrt{10}</span>. Denominador: <span class=\"tex\">|\\overline{z_3}|=|z_3|=\\sqrt{\\frac1{16}+\\frac3{16}}=\\frac12</span>; <span class=\"tex\">|i^9|=1</span>; <span class=\"tex\">|z_2|=10</span> (en <span class=\"tex\">10e^{\\frac{3\\pi}{2}i}</span> el 10 es el módulo). El denominador vale <span class=\"tex\">\\frac12\\cdot1\\cdot10=5</span>.</p><p><span class=\"tex\">|w|=\\dfrac{10\\sqrt{10}}{5}=2\\sqrt{10}</span>, la (A).</p><p>(B) <span class=\"tex\">\\sqrt{20}\\approx 4{,}47</span>, (C) <span class=\"tex\">\\sqrt5</span> y (D) <span class=\"tex\">\\frac{\\sqrt{10}}{2}</span> no coinciden con <span class=\"tex\">2\\sqrt{10}\\approx 6{,}32</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 3 · ej. 1</span>Considerá los complejos: <span class=\"tex\">z_1=-12+30i</span>, <span class=\"tex\">z_2=10\\cdot e^{\\frac{3\\pi}{2}i}</span>, <span class=\"tex\">z_3=-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i</span> y <span class=\"tex\">w=\\frac{2+z_1}{\\overline{z_3}\\cdot i^9\\cdot z_2}</span>. Indicá la única opción que muestra el módulo de <span class=\"tex\">w</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">10</span>",
   "<span class=\"tex\">10\\sqrt{10}</span>",
   "<span class=\"tex\">\\sqrt{10}</span>",
   "<span class=\"tex\">\\sqrt{5}</span>"
  ],
  "c": 2,
  "ex": "<p>Mismo planteo: <span class=\"tex\">|w|=\\dfrac{|2+z_1|}{|\\overline{z_3}|\\cdot|i^9|\\cdot|z_2|}</span>.</p><p><span class=\"tex\">2+z_1=-10+30i</span>, de módulo <span class=\"tex\">10\\sqrt{10}</span>. <span class=\"tex\">|\\overline{z_3}|=\\sqrt{\\frac14+\\frac34}=1</span>, <span class=\"tex\">|i^9|=1</span>, <span class=\"tex\">|z_2|=10</span>. Entonces <span class=\"tex\">|w|=\\dfrac{10\\sqrt{10}}{10}=\\sqrt{10}</span>, la (C).</p><p>(A) <span class=\"tex\">10</span> y (D) <span class=\"tex\">\\sqrt5</span> no salen. (B) <span class=\"tex\">10\\sqrt{10}</span> es el módulo del numerador solo: se olvidó dividir por <span class=\"tex\">|z_2|=10</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 4 · ej. 2</span>Considerá el complejo <span class=\"tex\">z</span> que satisface la ecuación: <span class=\"tex\">\\dfrac{z-4}{3}=5\\overline{z}+5i</span>. Elegí la única opción que muestra las partes real e imaginaria de <span class=\"tex\">z</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">Re(z)=-\\frac{2}{7},\\ Im(z)=\\frac{15}{14}</span>",
   "<span class=\"tex\">Re(z)=-\\frac{2}{7},\\ Im(z)=\\frac{15}{16}</span>",
   "<span class=\"tex\">Re(z)=-\\frac{8}{7},\\ Im(z)=-\\frac{3}{7}</span>",
   "<span class=\"tex\">Re(z)=\\frac{15}{14},\\ Im(z)=-\\frac{2}{7}</span>"
  ],
  "c": 1,
  "ex": "<p>Primero saco el denominador: <span class=\"tex\">\\dfrac{z-4}{3}=5\\overline{z}+5i\\iff z-4=15\\overline{z}+15i</span>. Con <span class=\"tex\">z=a+bi</span> y <span class=\"tex\">\\overline z=a-bi</span>:</p><p><span class=\"tex\">a+bi-4=15a-15bi+15i</span>. Paso todo a un lado y agrupo: <span class=\"tex\">(a-15a-4)+(b+15b-15)i=0</span>, o sea <span class=\"tex\">(-14a-4)+(16b-15)i=0</span>.</p><p>Un complejo es cero sólo si sus dos partes son cero: <span class=\"tex\">-14a-4=0\\Rightarrow a=-\\frac27</span> y <span class=\"tex\">16b-15=0\\Rightarrow b=\\frac{15}{16}</span>. La correcta es la (B).</p><p>(A) tiene <span class=\"tex\">\\operatorname{Im}=\\frac{15}{14}</span> (se dividió por 14 en lugar de 16). (C) y (D) no verifican la ecuación; la (D) además tiene las partes intercambiadas.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 1 · ej. 5</span>Considerá el complejo <span class=\"tex\">z</span> que satisface la ecuación: <span class=\"tex\">\\dfrac{z-3}{4}=2\\overline{z}+2i</span>. Elegí la única opción que muestra las partes real e imaginaria de <span class=\"tex\">z</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\operatorname{Re}(z)=-\\frac{3}{7},\\ \\operatorname{Im}(z)=-\\frac{8}{7}</span>",
   "<span class=\"tex\">\\operatorname{Re}(z)=\\frac{8}{9},\\ \\operatorname{Im}(z)=-\\frac{3}{7}</span>",
   "<span class=\"tex\">\\operatorname{Re}(z)=-\\frac{8}{7},\\ \\operatorname{Im}(z)=-\\frac{3}{7}</span>",
   "<span class=\"tex\">\\operatorname{Re}(z)=-\\frac{3}{7},\\ \\operatorname{Im}(z)=\\frac{8}{9}</span>"
  ],
  "c": 3,
  "ex": "<p><span class=\"tex\">\\dfrac{z-3}{4}=2\\overline{z}+2i\\iff z-3=8\\overline z+8i</span>. Con <span class=\"tex\">z=a+bi</span>: <span class=\"tex\">a+bi-3=8a-8bi+8i</span>.</p><p>Agrupo: <span class=\"tex\">(a-8a-3)+(b+8b-8)i=0</span>, es decir <span class=\"tex\">(-7a-3)+(9b-8)i=0</span>. Entonces <span class=\"tex\">a=-\\frac37</span> y <span class=\"tex\">b=\\frac89</span>. La correcta es la (D).</p><p>(A) <span class=\"tex\">\\operatorname{Im}=-\\frac87</span> tiene el signo y el denominador mal. (B) tiene las partes intercambiadas: <span class=\"tex\">\\frac89</span> y <span class=\"tex\">-\\frac37</span> son los valores correctos, pero cada uno en el lugar del otro. (C) <span class=\"tex\">-\\frac87,-\\frac37</span> no verifica la ecuación.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 3 · ej. 1</span>Considerá <span class=\"tex\">z \\in \\mathbb{C}</span> tal que cumple la ecuación <span class=\"tex\">\\dfrac{z+2\\overline{z}+1}{2\\operatorname{Re}(z)} = 3i</span>. Indicá la única opción verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "La parte real de <span class=\"tex\">z</span> es un número positivo.",
   "<span class=\"tex\">z</span> se ubica en el segundo cuadrante.",
   "<span class=\"tex\">z</span> tiene parte imaginaria nula.",
   "<span class=\"tex\">z</span> se ubica en el tercer cuadrante."
  ],
  "c": 1,
  "ex": "<p>Con <span class=\"tex\">z=a+bi</span>: <span class=\"tex\">\\overline z=a-bi</span>, así que <span class=\"tex\">z+2\\overline z+1=3a+1-bi</span>. Además <span class=\"tex\">2\\operatorname{Re}(z)=2a</span> (con <span class=\"tex\">a\\neq0</span>), y la ecuación es <span class=\"tex\">3a+1-bi=2a\\cdot 3i=6ai</span>.</p><p>Agrupo: <span class=\"tex\">(3a+1)+(-b-6a)i=0</span>. De la parte real, <span class=\"tex\">a=-\\frac13</span>; de la imaginaria, <span class=\"tex\">b=-6a=2</span>. Entonces <span class=\"tex\">z=-\\frac13+2i</span>: parte real negativa y parte imaginaria positiva, o sea segundo cuadrante. La correcta es la (B).</p><p>(A) es falsa: <span class=\"tex\">\\operatorname{Re}(z)=-\\frac13&lt;0</span>. (C) es falsa: <span class=\"tex\">\\operatorname{Im}(z)=2\\neq 0</span>. (D) es falsa: el tercer cuadrante pide <span class=\"tex\">\\operatorname{Im}(z)&lt;0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 5 · ej. 5</span>Sea <span class=\"tex\">z = \\dfrac{5+ik}{-9+i^3}</span> siendo <span class=\"tex\">k \\in \\mathbb{R}</span>. Indicá la opción que muestra el valor de <span class=\"tex\">k</span> para el cual se cumple la ecuación <span class=\"tex\">\\operatorname{Im}(z) = \\frac{1}{40}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\frac{59}{180}</span>",
   "<span class=\"tex\">\\frac{1}{3}</span>",
   "<span class=\"tex\">\\frac{-9-i}{40}</span>",
   "<span class=\"tex\">-\\frac{1}{5}</span>"
  ],
  "c": 0,
  "ex": "<p><span class=\"tex\">i^3=-i</span>, así que <span class=\"tex\">z=\\dfrac{5+ik}{-9-i}</span>. Para sacar el <span class=\"tex\">i</span> del denominador multiplico arriba y abajo por el conjugado <span class=\"tex\">-9+i</span>: el denominador queda <span class=\"tex\">81+1=82</span>.</p><p>Numerador: <span class=\"tex\">(5+ik)(-9+i)=-45+5i-9ki+ki^2=(-45-k)+(5-9k)i</span>. Entonces <span class=\"tex\">\\operatorname{Im}(z)=\\dfrac{5-9k}{82}</span>.</p><p>Planteo <span class=\"tex\">\\dfrac{5-9k}{82}=\\dfrac1{40}</span>: <span class=\"tex\">5-9k=\\dfrac{82}{40}=\\dfrac{41}{20}</span>, <span class=\"tex\">9k=\\dfrac{59}{20}</span> y <span class=\"tex\">k=\\dfrac{59}{180}</span>. La correcta es la (A).</p><p>(B) <span class=\"tex\">k=\\frac13</span> da <span class=\"tex\">\\operatorname{Im}=\\frac{2}{82}=\\frac1{41}\\neq\\frac1{40}</span>. (C) no sirve: <span class=\"tex\">k</span> es real y esa opción tiene una <span class=\"tex\">i</span>. (D) <span class=\"tex\">k=-\\frac15</span> da <span class=\"tex\">\\operatorname{Im}=\\frac{5+9/5}{82}=\\frac{17}{205}\\neq\\frac1{40}</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 5</span>El número complejo <span class=\"tex\">z</span> cumple la ecuación <span class=\"tex\">\\frac{i\\cdot z\\cdot(3+i)}{-1+i}=\\frac{Re(2-3i)}{1+i}</span>. El número complejo <span class=\"tex\">w</span> tiene módulo <span class=\"tex\">1</span> y argumento <span class=\"tex\">\\frac{7\\pi}{4}</span>. Indicá la única opción que muestra una afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">Re(z)&lt;Im(w)</span>",
   "<span class=\"tex\">Im(z)&gt;Im(w)</span>",
   "<span class=\"tex\">Im(z)&gt;Re(w)</span>",
   "<span class=\"tex\">Re(z)&gt;Re(w)</span>"
  ],
  "c": 1,
  "ex": "<p><span class=\"tex\">\\operatorname{Re}(2-3i)=2</span> y <span class=\"tex\">\\dfrac{2}{1+i}=\\dfrac{2(1-i)}{2}=1-i</span>. La ecuación queda <span class=\"tex\">\\dfrac{iz(3+i)}{-1+i}=1-i</span>.</p><p>Despejo: <span class=\"tex\">z=\\dfrac{(1-i)(-1+i)}{i(3+i)}</span>. El numerador es <span class=\"tex\">-(1-i)^2=-(-2i)=2i</span>. El denominador es <span class=\"tex\">3i+i^2=-1+3i</span>. Entonces <span class=\"tex\">z=\\dfrac{2i}{-1+3i}=\\dfrac{2i(-1-3i)}{10}=\\dfrac{6-2i}{10}=\\dfrac35-\\dfrac15i</span>.</p><p><span class=\"tex\">w=1\\cdot(\\cos\\frac{7\\pi}{4}+i\\operatorname{sen}\\frac{7\\pi}{4})=\\frac{\\sqrt2}{2}-\\frac{\\sqrt2}{2}i</span>. Comparo con <span class=\"tex\">\\operatorname{Re}(z)=0{,}6</span>, <span class=\"tex\">\\operatorname{Im}(z)=-0{,}2</span>, <span class=\"tex\">\\operatorname{Re}(w)\\approx0{,}71</span>, <span class=\"tex\">\\operatorname{Im}(w)\\approx-0{,}71</span>:</p><p>(A) <span class=\"tex\">0{,}6&lt;-0{,}71</span> es falsa. (B) <span class=\"tex\">-0{,}2&gt;-0{,}71</span> es verdadera. (C) <span class=\"tex\">-0{,}2&gt;0{,}71</span> es falsa. (D) <span class=\"tex\">0{,}6&gt;0{,}71</span> es falsa. La correcta es la (B).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 1 · ej. 5</span>El número complejo <span class=\"tex\">z</span> cumple la ecuación <span class=\"tex\">\\frac{i\\cdot z\\cdot(2+i)}{-1+i}=\\frac{Re(3-2i)}{1+i}</span>. El número complejo <span class=\"tex\">w</span> tiene módulo <span class=\"tex\">1</span> y argumento <span class=\"tex\">\\frac{3\\pi}{4}</span>. Indicá la única opción que muestra una afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">Re(z)&lt;Re(w)</span>",
   "<span class=\"tex\">Re(z)&gt;Im(w)</span>",
   "<span class=\"tex\">Im(z)&gt;Im(w)</span>",
   "<span class=\"tex\">Im(z)&lt;Re(w)</span>"
  ],
  "c": 1,
  "ex": "<p><span class=\"tex\">\\operatorname{Re}(3-2i)=3</span> y <span class=\"tex\">\\dfrac{3}{1+i}=\\dfrac{3(1-i)}{2}</span>. Despejo <span class=\"tex\">z=\\dfrac{\\frac32(1-i)(-1+i)}{i(2+i)}</span>. El numerador es <span class=\"tex\">\\frac32\\cdot 2i=3i</span> (porque <span class=\"tex\">(1-i)(-1+i)=-(1-i)^2=2i</span>) y el denominador es <span class=\"tex\">2i+i^2=-1+2i</span>.</p><p><span class=\"tex\">z=\\dfrac{3i}{-1+2i}=\\dfrac{3i(-1-2i)}{5}=\\dfrac{6-3i}{5}=\\dfrac65-\\dfrac35i</span>.</p><p><span class=\"tex\">w=\\cos\\frac{3\\pi}{4}+i\\operatorname{sen}\\frac{3\\pi}{4}=-\\frac{\\sqrt2}{2}+\\frac{\\sqrt2}{2}i</span>. Con <span class=\"tex\">\\operatorname{Re}(z)=1{,}2</span>, <span class=\"tex\">\\operatorname{Im}(z)=-0{,}6</span>, <span class=\"tex\">\\operatorname{Re}(w)\\approx-0{,}71</span>, <span class=\"tex\">\\operatorname{Im}(w)\\approx0{,}71</span>:</p><p>(A) <span class=\"tex\">1{,}2&lt;-0{,}71</span> es falsa. (B) <span class=\"tex\">1{,}2&gt;0{,}71</span> es verdadera. (C) <span class=\"tex\">-0{,}6&gt;0{,}71</span> es falsa. (D) <span class=\"tex\">-0{,}6&lt;-0{,}71</span> es falsa. La correcta es la (B).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 4 · ej. 5</span>Considerá los complejos: <span class=\"tex\">z_1=2\\left(\\operatorname{sen}\\left(\\frac{\\pi}{3}\\right)+i\\cos\\left(\\frac{\\pi}{3}\\right)\\right)</span> y <span class=\"tex\">z_2=3\\cdot e^{\\frac{\\pi}{4}i}</span>. Elegí la opción que muestra el cociente entre <span class=\"tex\">Im[(z_1)^5]</span> e <span class=\"tex\">Im[\\overline{z_2}]</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">-16</span>",
   "<span class=\"tex\">-3\\frac{\\sqrt{2}}{2}</span>",
   "<span class=\"tex\">-16\\sqrt{3}</span>",
   "<span class=\"tex\">-\\frac{16}{3}\\sqrt{2}</span>"
  ],
  "c": 3,
  "ex": "<p>Ojo: <span class=\"tex\">z_1=2(\\operatorname{sen}\\frac{\\pi}{3}+i\\cos\\frac{\\pi}{3})</span> tiene el seno donde va el coseno. Como <span class=\"tex\">\\operatorname{sen}\\frac{\\pi}{3}=\\cos\\frac{\\pi}{6}</span> y <span class=\"tex\">\\cos\\frac{\\pi}{3}=\\operatorname{sen}\\frac{\\pi}{6}</span>, resulta <span class=\"tex\">z_1=2(\\cos\\frac{\\pi}{6}+i\\operatorname{sen}\\frac{\\pi}{6})</span>: módulo 2 y argumento <span class=\"tex\">\\frac{\\pi}{6}</span>.</p><p>De Moivre: <span class=\"tex\">z_1^5=2^5(\\cos\\frac{5\\pi}{6}+i\\operatorname{sen}\\frac{5\\pi}{6})=32\\left(-\\frac{\\sqrt3}{2}+\\frac12i\\right)=-16\\sqrt3+16i</span>, entonces <span class=\"tex\">\\operatorname{Im}(z_1^5)=16</span>.</p><p><span class=\"tex\">z_2=3e^{\\frac{\\pi}{4}i}=\\frac{3\\sqrt2}{2}+\\frac{3\\sqrt2}{2}i</span>, y su conjugado tiene <span class=\"tex\">\\operatorname{Im}(\\overline{z_2})=-\\frac{3\\sqrt2}{2}</span>.</p><p>Cociente: <span class=\"tex\">\\dfrac{16}{-3\\sqrt2/2}=-\\dfrac{32}{3\\sqrt2}=-\\dfrac{16\\sqrt2}{3}\\approx-7{,}5</span>. La correcta es la (D).</p><p>(A) <span class=\"tex\">-16</span> no sale. (B) <span class=\"tex\">-\\frac{3\\sqrt2}{2}</span> es sólo el denominador. (C) <span class=\"tex\">-16\\sqrt3</span> es <span class=\"tex\">\\operatorname{Re}(z_1^5)</span>, la parte real, no la imaginaria.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 9 · ej. 5</span>Considerá los complejos: <span class=\"tex\">z_1=2\\left(\\operatorname{sen}\\left(\\frac{\\pi}{6}\\right)+i\\cos\\left(\\frac{\\pi}{6}\\right)\\right)</span> y <span class=\"tex\">z_2=e^{\\frac{3\\pi}{4}i}</span>. Elegí la opción que muestra el cociente entre <span class=\"tex\">Im[(z_1)^7]</span> e <span class=\"tex\">Im[\\overline{z_2}]</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">64\\sqrt{3}</span>",
   "<span class=\"tex\">-\\frac{\\sqrt{2}}{2}</span>",
   "<span class=\"tex\">-64\\sqrt{6}</span>",
   "<span class=\"tex\">-32\\sqrt{6}</span>"
  ],
  "c": 2,
  "ex": "<p><span class=\"tex\">z_1=2(\\operatorname{sen}\\frac{\\pi}{6}+i\\cos\\frac{\\pi}{6})</span> tiene seno y coseno intercambiados: <span class=\"tex\">\\operatorname{sen}\\frac{\\pi}{6}=\\cos\\frac{\\pi}{3}</span> y <span class=\"tex\">\\cos\\frac{\\pi}{6}=\\operatorname{sen}\\frac{\\pi}{3}</span>. Entonces <span class=\"tex\">z_1=2(\\cos\\frac{\\pi}{3}+i\\operatorname{sen}\\frac{\\pi}{3})</span>.</p><p><span class=\"tex\">z_1^7=2^7(\\cos\\frac{7\\pi}{3}+i\\operatorname{sen}\\frac{7\\pi}{3})</span> y <span class=\"tex\">\\frac{7\\pi}{3}=\\frac{\\pi}{3}+2\\pi</span>, así que <span class=\"tex\">z_1^7=128\\left(\\frac12+\\frac{\\sqrt3}{2}i\\right)=64+64\\sqrt3i</span> y <span class=\"tex\">\\operatorname{Im}(z_1^7)=64\\sqrt3</span>.</p><p><span class=\"tex\">z_2=e^{\\frac{3\\pi}{4}i}=-\\frac{\\sqrt2}{2}+\\frac{\\sqrt2}{2}i</span>, y <span class=\"tex\">\\operatorname{Im}(\\overline{z_2})=-\\frac{\\sqrt2}{2}</span>.</p><p>Cociente: <span class=\"tex\">\\dfrac{64\\sqrt3}{-\\sqrt2/2}=-\\dfrac{128\\sqrt3}{\\sqrt2}=-64\\sqrt6</span>. La correcta es la (C).</p><p>(A) <span class=\"tex\">64\\sqrt3</span> es sólo el numerador y (B) <span class=\"tex\">-\\frac{\\sqrt2}{2}</span> sólo el denominador. (D) <span class=\"tex\">-32\\sqrt6</span> sale de usar <span class=\"tex\">2^6</span> en lugar de <span class=\"tex\">2^7</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 12 · ej. 1</span>Considerá los complejos: <span class=\"tex\">z_1 = 2\\left(\\sin\\left(\\frac{\\pi}{3}\\right) + i\\cos\\left(\\frac{\\pi}{3}\\right)\\right)</span> y <span class=\"tex\">z_2 = 3\\cdot e^{\\frac{\\pi}{4}i}</span>. Elegí la opción que muestra el cociente entre <span class=\"tex\">\\operatorname{Im}[(z_1)^5]</span> y <span class=\"tex\">\\operatorname{Im}[\\overline{z_2}]</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">-16</span>",
   "<span class=\"tex\">-3\\frac{\\sqrt{2}}{2}</span>",
   "<span class=\"tex\">-16\\sqrt{3}</span>",
   "<span class=\"tex\">-\\frac{16}{3}\\sqrt{2}</span>"
  ],
  "c": 3,
  "ex": "<p>Es el mismo ejercicio que otro tema de ese parcial (potencia 5 y conjugado), sólo que las opciones están en otro orden. <span class=\"tex\">z_1=2(\\operatorname{sen}\\frac{\\pi}{3}+i\\cos\\frac{\\pi}{3})=2(\\cos\\frac{\\pi}{6}+i\\operatorname{sen}\\frac{\\pi}{6})</span>, porque <span class=\"tex\">\\operatorname{sen}\\frac{\\pi}{3}=\\cos\\frac{\\pi}{6}</span> y <span class=\"tex\">\\cos\\frac{\\pi}{3}=\\operatorname{sen}\\frac{\\pi}{6}</span>.</p><p><span class=\"tex\">z_1^5=32(\\cos\\frac{5\\pi}{6}+i\\operatorname{sen}\\frac{5\\pi}{6})=-16\\sqrt3+16i</span>, así que <span class=\"tex\">\\operatorname{Im}(z_1^5)=16</span>. Además <span class=\"tex\">\\overline{z_2}=\\frac{3\\sqrt2}{2}-\\frac{3\\sqrt2}{2}i</span> tiene <span class=\"tex\">\\operatorname{Im}=-\\frac{3\\sqrt2}{2}</span>.</p><p>El cociente es <span class=\"tex\">\\dfrac{16}{-3\\sqrt2/2}=-\\dfrac{16\\sqrt2}{3}</span>, la (D).</p><p>(A) <span class=\"tex\">-16</span> no sale. (B) <span class=\"tex\">-\\frac{3\\sqrt2}{2}</span> es sólo el denominador. (C) <span class=\"tex\">-16\\sqrt3</span> es la parte real de <span class=\"tex\">z_1^5</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 11 · ej. 1</span>Considerá los complejos: <span class=\"tex\">z_1 = 2\\left(\\sin\\left(\\frac{\\pi}{6}\\right) + i\\cos\\left(\\frac{\\pi}{6}\\right)\\right)</span> y <span class=\"tex\">z_2 = e^{\\frac{3\\pi}{4}i}</span>. Elegí la opción que muestra el cociente entre <span class=\"tex\">\\operatorname{Im}[(z_1)^7]</span> y <span class=\"tex\">\\operatorname{Im}[\\overline{z_2}]</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">64\\sqrt{3}</span>",
   "<span class=\"tex\">-\\frac{\\sqrt{2}}{2}</span>",
   "<span class=\"tex\">-64\\sqrt{6}</span>",
   "<span class=\"tex\">-32\\sqrt{6}</span>"
  ],
  "c": 2,
  "ex": "<p>Mismo ejercicio que otro tema (potencia 7 y conjugado) con las opciones en otro orden. <span class=\"tex\">z_1=2(\\operatorname{sen}\\frac{\\pi}{6}+i\\cos\\frac{\\pi}{6})=2(\\cos\\frac{\\pi}{3}+i\\operatorname{sen}\\frac{\\pi}{3})</span>.</p><p><span class=\"tex\">z_1^7=128\\,(\\cos\\frac{7\\pi}{3}+i\\operatorname{sen}\\frac{7\\pi}{3})=128\\left(\\frac12+\\frac{\\sqrt3}{2}i\\right)=64+64\\sqrt3i</span>. <span class=\"tex\">\\overline{z_2}=-\\frac{\\sqrt2}{2}-\\frac{\\sqrt2}{2}i</span>.</p><p>Cociente de partes imaginarias: <span class=\"tex\">\\dfrac{64\\sqrt3}{-\\sqrt2/2}=-64\\sqrt6</span>, la (C).</p><p>(A) <span class=\"tex\">64\\sqrt3</span> es sólo el numerador, (B) <span class=\"tex\">-\\frac{\\sqrt2}{2}</span> sólo el denominador y (D) <span class=\"tex\">-32\\sqrt6</span> sale de usar <span class=\"tex\">2^6</span> en vez de <span class=\"tex\">2^7</span>.</p>"
 }
]);

registerExercises('algebra-segundo-parcial', '7', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 5</span><span class=\"tex\">S</span> es el conjunto solución de la ecuación <span class=\"tex\">\\dfrac{z^3+3}{i}=122i</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "El conjunto <span class=\"tex\">S</span> tiene cuatro elementos.",
   "La suma de todos los elementos de <span class=\"tex\">S</span> es 0.",
   "El conjunto <span class=\"tex\">S</span> no contiene números reales.",
   "Uno de los elementos de <span class=\"tex\">S</span> es un complejo imaginario puro."
  ],
  "c": 1,
  "ex": "<p>Despejo: <span class=\"tex\">\\dfrac{z^3+3}{i}=122i\\iff z^3+3=122i\\cdot i=-122\\iff z^3=-125</span>.</p><p><span class=\"tex\">-125=125\\,e^{i\\pi}</span>, así que las raíces cúbicas tienen módulo <span class=\"tex\">5</span> y argumentos <span class=\"tex\">\\frac{\\pi+2k\\pi}{3}</span>: <span class=\"tex\">\\frac{\\pi}{3}</span>, <span class=\"tex\">\\pi</span> y <span class=\"tex\">\\frac{5\\pi}{3}</span>. Son <span class=\"tex\">\\frac52+\\frac{5\\sqrt3}{2}i</span>, <span class=\"tex\">-5</span> y <span class=\"tex\">\\frac52-\\frac{5\\sqrt3}{2}i</span>.</p><p>(A) es falsa: una ecuación de grado 3 tiene tres soluciones, no cuatro. (B) es verdadera: <span class=\"tex\">-5+\\frac52+\\frac52=0</span> (las partes imaginarias se cancelan). (C) es falsa: <span class=\"tex\">-5</span> es real. (D) es falsa: ninguna solución tiene parte real nula. La correcta es la (B).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 5 · ej. 5</span><span class=\"tex\">S</span> es el conjunto solución de la ecuación <span class=\"tex\">\\dfrac{z^3+2}{i}=25i</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "El conjunto <span class=\"tex\">S</span> tiene cuatro elementos.",
   "Uno de los elementos de <span class=\"tex\">S</span> es un complejo imaginario puro.",
   "El conjunto <span class=\"tex\">S</span> no contiene números reales.",
   "La suma de todos los elementos de <span class=\"tex\">S</span> es 0."
  ],
  "c": 3,
  "ex": "<p><span class=\"tex\">\\dfrac{z^3+2}{i}=25i\\iff z^3+2=25i\\cdot i=-25\\iff z^3=-27</span>.</p><p>Las raíces cúbicas de <span class=\"tex\">-27=27e^{i\\pi}</span> tienen módulo <span class=\"tex\">3</span> y argumentos <span class=\"tex\">\\frac{\\pi}{3}</span>, <span class=\"tex\">\\pi</span>, <span class=\"tex\">\\frac{5\\pi}{3}</span>: son <span class=\"tex\">\\frac32+\\frac{3\\sqrt3}{2}i</span>, <span class=\"tex\">-3</span> y <span class=\"tex\">\\frac32-\\frac{3\\sqrt3}{2}i</span>.</p><p>(A) es falsa: son tres soluciones. (B) es falsa: ninguna es imaginaria pura. (C) es falsa: <span class=\"tex\">-3</span> es real. (D) es verdadera: <span class=\"tex\">-3+\\frac32+\\frac32=0</span>. La correcta es la (D).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 7 · ej. 2</span><span class=\"tex\">S</span> es el conjunto solución de la ecuación <span class=\"tex\">\\frac{z^3+2}{i}=25i</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "El conjunto <span class=\"tex\">S</span> tiene cuatro elementos.",
   "Uno de los elementos de <span class=\"tex\">S</span> es un complejo imaginario puro.",
   "El conjunto <span class=\"tex\">S</span> no contiene números reales.",
   "La suma de todos los elementos de <span class=\"tex\">S</span> es 0."
  ],
  "c": 3,
  "ex": "<p>Es la misma ecuación que en otro tema de ese parcial: <span class=\"tex\">\\dfrac{z^3+2}{i}=25i\\iff z^3=-27</span>.</p><p>Las tres raíces cúbicas de <span class=\"tex\">-27</span> son <span class=\"tex\">-3</span>, <span class=\"tex\">\\frac32+\\frac{3\\sqrt3}{2}i</span> y <span class=\"tex\">\\frac32-\\frac{3\\sqrt3}{2}i</span>.</p><p>(A) es falsa: hay tres soluciones, no cuatro. (B) es falsa: ninguna tiene parte real nula. (C) es falsa: <span class=\"tex\">-3</span> es real. (D) es verdadera: la suma es <span class=\"tex\">-3+\\frac32+\\frac32=0</span>. La correcta es la (D).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 4 · ej. 6</span>Elegí la opción que contiene una solución <span class=\"tex\">z\\in\\mathbb{C}</span> de la ecuación <span class=\"tex\">z^3=(1+i)(5+7i)^3</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(5+7i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{5}{12}\\pi\\right)+i\\operatorname{sen}\\left(\\frac{5}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(5-7i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{17}{12}\\pi\\right)+i\\operatorname{sen}\\left(\\frac{17}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(5-7i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{9}{12}\\pi\\right)+i\\operatorname{sen}\\left(\\frac{9}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(5+7i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{9}{12}\\pi\\right)+i\\operatorname{sen}\\left(\\frac{9}{12}\\pi\\right)\\right)</span>"
  ],
  "c": 3,
  "ex": "<p>Como <span class=\"tex\">5+7i</span> aparece al cubo a la derecha, divido: <span class=\"tex\">z^3=(1+i)(5+7i)^3\\iff\\left(\\dfrac{z}{5+7i}\\right)^3=1+i</span>. Entonces <span class=\"tex\">\\dfrac{z}{5+7i}</span> es una raíz cúbica de <span class=\"tex\">1+i</span>.</p><p><span class=\"tex\">1+i=\\sqrt2\\,e^{i\\pi/4}</span>. Las raíces cúbicas tienen módulo <span class=\"tex\">\\sqrt[6]{2}</span> y argumentos <span class=\"tex\">\\frac{\\pi/4+2k\\pi}{3}=\\frac{\\pi}{12}+\\frac{2k\\pi}{3}</span>: <span class=\"tex\">\\frac{\\pi}{12}</span>, <span class=\"tex\">\\frac{9\\pi}{12}</span> y <span class=\"tex\">\\frac{17\\pi}{12}</span>. Por lo tanto <span class=\"tex\">z=(5+7i)\\sqrt[6]{2}\\,(\\cos\\theta+i\\operatorname{sen}\\theta)</span> con <span class=\"tex\">\\theta</span> uno de esos tres.</p><p>(A) tiene <span class=\"tex\">\\theta=\\frac{5\\pi}{12}</span>, que no es ninguno de los tres. (B) y (C) multiplican por <span class=\"tex\">5-7i</span> en lugar de <span class=\"tex\">5+7i</span>, y <span class=\"tex\">(5-7i)^3\\neq(5+7i)^3</span>. (D) tiene el factor <span class=\"tex\">5+7i</span> y <span class=\"tex\">\\theta=\\frac{9\\pi}{12}</span>: es solución.</p><p>La correcta es la (D). Ojo: la resolución oficial de este ejercicio nombra el argumento <span class=\"tex\">\\frac{17\\pi}{12}</span>, pero esa raíz no figura entre las opciones con el factor <span class=\"tex\">5+7i</span>; la que sirve es <span class=\"tex\">\\frac{9\\pi}{12}</span>, que también es una de las tres.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 12 · ej. 2</span>Elegí la opción que contiene una solución <span class=\"tex\">z \\in \\mathbb{C}</span> de la ecuación <span class=\"tex\">z^3 = (1+i)(5+7i)^3</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(5+7i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{5}{12}\\pi\\right)+i\\sin\\left(\\frac{5}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(5-7i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{17}{12}\\pi\\right)+i\\sin\\left(\\frac{17}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(5-7i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{9}{12}\\pi\\right)+i\\sin\\left(\\frac{9}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(5+7i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{9}{12}\\pi\\right)+i\\sin\\left(\\frac{9}{12}\\pi\\right)\\right)</span>"
  ],
  "c": 3,
  "ex": "<p>Mismo ejercicio que otro tema, con las opciones en otro orden. <span class=\"tex\">z^3=(1+i)(5+7i)^3\\iff\\left(\\dfrac{z}{5+7i}\\right)^3=1+i</span>, así que <span class=\"tex\">\\frac{z}{5+7i}</span> es raíz cúbica de <span class=\"tex\">1+i=\\sqrt2e^{i\\pi/4}</span>: módulo <span class=\"tex\">\\sqrt[6]2</span> y argumentos <span class=\"tex\">\\frac{\\pi}{12},\\frac{9\\pi}{12},\\frac{17\\pi}{12}</span>.</p><p>(A) tiene <span class=\"tex\">\\frac{5\\pi}{12}</span>, que no es raíz. (B) y (C) usan <span class=\"tex\">5-7i</span> como factor, que no es el correcto. (D) es <span class=\"tex\">(5+7i)\\sqrt[6]2\\,\\mathrm{cis}\\frac{9\\pi}{12}</span>: es solución.</p><p>La correcta es la (D). (La resolución oficial menciona <span class=\"tex\">\\frac{17\\pi}{12}</span> por error; el argumento <span class=\"tex\">\\frac{9\\pi}{12}</span> también es una de las tres raíces.)</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 9 · ej. 6</span>Elegí la opción que contiene una solución <span class=\"tex\">z\\in\\mathbb{C}</span> de la ecuación <span class=\"tex\">z^3=(1+i)(3-2i)^3</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(3+2i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{9}{12}\\pi\\right)+i\\operatorname{sen}\\left(\\frac{9}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(3-2i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{17}{12}\\pi\\right)+i\\operatorname{sen}\\left(\\frac{17}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(3-2i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{5}{12}\\pi\\right)+i\\operatorname{sen}\\left(\\frac{5}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(3+2i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{17}{12}\\pi\\right)+i\\operatorname{sen}\\left(\\frac{17}{12}\\pi\\right)\\right)</span>"
  ],
  "c": 1,
  "ex": "<p>Divido por <span class=\"tex\">(3-2i)^3</span>: <span class=\"tex\">\\left(\\dfrac{z}{3-2i}\\right)^3=1+i</span>. Las raíces cúbicas de <span class=\"tex\">1+i=\\sqrt2e^{i\\pi/4}</span> tienen módulo <span class=\"tex\">\\sqrt[6]2</span> y argumentos <span class=\"tex\">\\frac{\\pi}{12}</span>, <span class=\"tex\">\\frac{9\\pi}{12}</span>, <span class=\"tex\">\\frac{17\\pi}{12}</span>.</p><p>Entonces las soluciones son <span class=\"tex\">z=(3-2i)\\sqrt[6]2\\,\\mathrm{cis}\\theta</span> con <span class=\"tex\">\\theta\\in\\{\\frac{\\pi}{12},\\frac{9\\pi}{12},\\frac{17\\pi}{12}\\}</span>.</p><p>(A) y (D) usan el factor <span class=\"tex\">3+2i</span>, que no es el de la ecuación. (C) tiene el factor correcto pero <span class=\"tex\">\\theta=\\frac{5\\pi}{12}</span>, que no es raíz. (B) tiene <span class=\"tex\">(3-2i)</span> y <span class=\"tex\">\\theta=\\frac{17\\pi}{12}</span>: es solución. La correcta es la (B).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 11 · ej. 2</span>Elegí la opción que contiene una solución <span class=\"tex\">z \\in \\mathbb{C}</span> de la ecuación <span class=\"tex\">z^3 = (1+i)(3-2i)^3</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(3+2i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{9}{12}\\pi\\right)+i\\sin\\left(\\frac{9}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(3-2i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{17}{12}\\pi\\right)+i\\sin\\left(\\frac{17}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(3-2i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{5}{12}\\pi\\right)+i\\sin\\left(\\frac{5}{12}\\pi\\right)\\right)</span>",
   "<span class=\"tex\">(3+2i)\\sqrt[6]{2}\\left(\\cos\\left(\\frac{17}{12}\\pi\\right)+i\\sin\\left(\\frac{17}{12}\\pi\\right)\\right)</span>"
  ],
  "c": 1,
  "ex": "<p>Mismo ejercicio que otro tema, con las opciones en otro orden. <span class=\"tex\">\\left(\\dfrac{z}{3-2i}\\right)^3=1+i</span>, y las raíces cúbicas de <span class=\"tex\">1+i</span> tienen módulo <span class=\"tex\">\\sqrt[6]2</span> y argumentos <span class=\"tex\">\\frac{\\pi}{12},\\frac{9\\pi}{12},\\frac{17\\pi}{12}</span>.</p><p>(A) y (D) multiplican por <span class=\"tex\">3+2i</span>: no sirven. (C) tiene <span class=\"tex\">\\theta=\\frac{5\\pi}{12}</span>, que no es raíz. (B) es <span class=\"tex\">(3-2i)\\sqrt[6]2\\,\\mathrm{cis}\\frac{17\\pi}{12}</span>: es solución. La correcta es la (B).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 5 · ej. 6</span>Considerá el conjunto <span class=\"tex\">A = \\{z \\in \\mathbb{C} : (z+1)^3 = 1\\}</span>. Indicá la única opción verdadera acerca de <span class=\"tex\">A</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">A</span> tiene dos elementos con parte real positiva.",
   "El número <span class=\"tex\">z=-1+i</span> pertenece a <span class=\"tex\">A</span>.",
   "Los elementos de <span class=\"tex\">A</span> se ubican en el primer y cuarto cuadrante.",
   "Los elementos de <span class=\"tex\">A</span> no nulos tienen argumento menor a <span class=\"tex\">\\frac{5\\pi}{3}</span>."
  ],
  "c": 3,
  "ex": "<p>Si <span class=\"tex\">(z+1)^3=1</span>, entonces <span class=\"tex\">z+1</span> es una raíz cúbica de la unidad: <span class=\"tex\">1</span>, <span class=\"tex\">-\\frac12+\\frac{\\sqrt3}{2}i</span> o <span class=\"tex\">-\\frac12-\\frac{\\sqrt3}{2}i</span>. Restando 1: <span class=\"tex\">A=\\left\\{0,\\ -\\frac32+\\frac{\\sqrt3}{2}i,\\ -\\frac32-\\frac{\\sqrt3}{2}i\\right\\}</span>.</p><p>(A) es falsa: ninguno tiene parte real positiva. (B) es falsa: <span class=\"tex\">z=-1+i</span> da <span class=\"tex\">(z+1)^3=i^3=-i\\neq1</span>. (C) es falsa: <span class=\"tex\">0</span> no está en ningún cuadrante y los otros dos tienen parte real negativa, o sea que están en el segundo y el tercero.</p><p>(D) es verdadera: <span class=\"tex\">-\\frac32+\\frac{\\sqrt3}{2}i</span> tiene argumento <span class=\"tex\">\\pi-\\arctan\\frac{\\sqrt3}{3}=\\frac{5\\pi}{6}</span> y su conjugado <span class=\"tex\">\\frac{7\\pi}{6}</span> (tomando argumentos en <span class=\"tex\">[0,2\\pi)</span>), y los dos son menores que <span class=\"tex\">\\frac{5\\pi}{3}</span>. La correcta es la (D).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 6</span>Considerá la ecuación <span class=\"tex\">i\\cdot z^6\\cdot\\overline{z}+64i=0</span>, con <span class=\"tex\">z\\in\\mathbb{C}</span>. Indicá la opción que muestra la cantidad de soluciones de la ecuación dada que cumplen que <span class=\"tex\">\\frac{\\pi}{2}\\le arg(z)\\le 2\\pi</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">1</span>",
   "<span class=\"tex\">6</span>",
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">4</span>"
  ],
  "c": 3,
  "ex": "<p><span class=\"tex\">i\\,z^6\\overline z+64i=0\\iff i\\,(z^6\\overline z+64)=0\\iff z^6\\overline z=-64</span>. Uso polar: <span class=\"tex\">z=r\\,e^{i\\theta}</span>, <span class=\"tex\">\\overline z=r\\,e^{-i\\theta}</span> y <span class=\"tex\">-64=64\\,e^{i\\pi}</span>.</p><p>Módulos: <span class=\"tex\">r^6\\cdot r=64\\Rightarrow r^7=64</span>, un número positivo único. Argumentos: <span class=\"tex\">6\\theta-\\theta=\\pi+2k\\pi\\Rightarrow\\theta=\\dfrac{\\pi}{5}+\\dfrac{2k\\pi}{5}</span>. Con <span class=\"tex\">k=0,\\dots,4</span> hay cinco soluciones, de argumentos <span class=\"tex\">\\frac{\\pi}{5},\\frac{3\\pi}{5},\\pi,\\frac{7\\pi}{5},\\frac{9\\pi}{5}</span>.</p><p>Pide <span class=\"tex\">\\frac{\\pi}{2}\\le\\arg(z)\\le2\\pi</span>: queda afuera sólo <span class=\"tex\">\\frac{\\pi}{5}</span> (que es menor que <span class=\"tex\">\\frac{\\pi}{2}</span>). Quedan 4. La correcta es la (D).</p><p>(A) <span class=\"tex\">1</span> y (C) <span class=\"tex\">2</span> son pocas. (B) <span class=\"tex\">6</span> es imposible: la ecuación tiene sólo cinco soluciones en total.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 1 · ej. 6</span>Considerá la ecuación <span class=\"tex\">i\\cdot z^5\\cdot\\overline{z}+64i=0</span>, con <span class=\"tex\">z\\in\\mathbb{C}</span>. Indicá la opción que muestra la cantidad de soluciones de la ecuación dada que cumplen que <span class=\"tex\">0\\le arg(z)\\le\\frac{3\\pi}{2}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">1</span>",
   "<span class=\"tex\">3</span>",
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">0</span>"
  ],
  "c": 1,
  "ex": "<p><span class=\"tex\">i\\,z^5\\overline z+64i=0\\iff z^5\\overline z=-64</span>. En polar, con <span class=\"tex\">z=re^{i\\theta}</span>: módulos <span class=\"tex\">r^5\\cdot r=r^6=64\\Rightarrow r=2</span>. Argumentos: <span class=\"tex\">5\\theta-\\theta=\\pi+2k\\pi\\Rightarrow\\theta=\\dfrac{\\pi}{4}+\\dfrac{k\\pi}{2}</span>.</p><p>Con <span class=\"tex\">k=0,\\dots,3</span> hay cuatro soluciones, de argumentos <span class=\"tex\">\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}</span>.</p><p>La condición es <span class=\"tex\">0\\le\\arg(z)\\le\\frac{3\\pi}{2}</span>: cumplen <span class=\"tex\">\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4}</span> y queda afuera <span class=\"tex\">\\frac{7\\pi}{4}</span> (es mayor que <span class=\"tex\">\\frac{3\\pi}{2}</span>). Son 3. La correcta es la (B).</p><p>(A) <span class=\"tex\">1</span> y (C) <span class=\"tex\">2</span> son pocas. (D) <span class=\"tex\">0</span> es imposible: <span class=\"tex\">\\frac{\\pi}{4}</span> ya cumple la condición.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 4 · ej. 2</span>Considerá <span class=\"tex\">z\\in\\mathbb{C}\\setminus\\{0\\}</span> las soluciones de la ecuación <span class=\"tex\">-5\\sqrt{2}(1+i)^2\\cdot\\overline{z}=z^4\\cdot(5-5i)^{-1}</span>. Indicá la cantidad de soluciones <span class=\"tex\">z</span> que se ubican en el segundo cuadrante. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">1</span>",
   "<span class=\"tex\">0</span>",
   "<span class=\"tex\">4</span>",
   "<span class=\"tex\">2</span>"
  ],
  "c": 0,
  "ex": "<p>Simplifico: <span class=\"tex\">(1+i)^2=2i</span>, así que el lado izquierdo es <span class=\"tex\">-10\\sqrt2\\,i\\,\\overline z</span>. Multiplico por <span class=\"tex\">(5-5i)</span>: <span class=\"tex\">z^4=-10\\sqrt2\\,i(5-5i)\\overline z=-10\\sqrt2(5+5i)\\overline z=-50\\sqrt2(1+i)\\overline z</span>.</p><p>El número <span class=\"tex\">-50\\sqrt2(1+i)</span> tiene módulo <span class=\"tex\">50\\sqrt2\\cdot\\sqrt2=100</span> y argumento <span class=\"tex\">\\pi+\\frac{\\pi}{4}=\\frac{5\\pi}{4}</span>. Entonces <span class=\"tex\">z^4=100\\,e^{i5\\pi/4}\\,\\overline z</span>.</p><p>Módulos: <span class=\"tex\">r^4=100\\,r\\Rightarrow r^3=100</span> (sirve <span class=\"tex\">r&gt;0</span> porque <span class=\"tex\">z\\neq0</span>). Argumentos: <span class=\"tex\">4\\theta=\\frac{5\\pi}{4}-\\theta+2k\\pi\\Rightarrow\\theta=\\frac{\\pi}{4}+\\frac{2k\\pi}{5}</span>. Con <span class=\"tex\">k=0,\\dots,4</span>: <span class=\"tex\">\\frac{5\\pi}{20},\\frac{13\\pi}{20},\\frac{21\\pi}{20},\\frac{29\\pi}{20},\\frac{37\\pi}{20}</span>.</p><p>El segundo cuadrante es <span class=\"tex\">\\frac{\\pi}{2}&lt;\\theta&lt;\\pi</span>, o sea entre <span class=\"tex\">\\frac{10\\pi}{20}</span> y <span class=\"tex\">\\frac{20\\pi}{20}</span>: sólo cae <span class=\"tex\">\\frac{13\\pi}{20}</span>. Hay 1. La correcta es la (A).</p><p>(B) <span class=\"tex\">0</span> no: hay una. (C) <span class=\"tex\">4</span> y (D) <span class=\"tex\">2</span> son demasiadas.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 3 · ej. 2</span>Considerá <span class=\"tex\">z\\in\\mathbb{C}\\setminus\\{0\\}</span> las soluciones de la ecuación <span class=\"tex\">4\\sqrt{2}(1+i)^2\\cdot\\overline{z}=z^4\\cdot(4-4i)^{-1}</span>. Indicá la cantidad de soluciones <span class=\"tex\">z</span> que se ubican en el primer cuadrante. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">4</span>",
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">1</span>",
   "<span class=\"tex\">3</span>"
  ],
  "c": 1,
  "ex": "<p><span class=\"tex\">(1+i)^2=2i</span>, así que el lado izquierdo es <span class=\"tex\">8\\sqrt2\\,i\\,\\overline z</span>. Multiplico por <span class=\"tex\">(4-4i)</span>: <span class=\"tex\">z^4=8\\sqrt2\\,i(4-4i)\\overline z=8\\sqrt2(4+4i)\\overline z=32\\sqrt2(1+i)\\overline z</span>.</p><p>El número <span class=\"tex\">32\\sqrt2(1+i)</span> tiene módulo <span class=\"tex\">32\\sqrt2\\cdot\\sqrt2=64</span> y argumento <span class=\"tex\">\\frac{\\pi}{4}</span>. Entonces <span class=\"tex\">z^4=64\\,e^{i\\pi/4}\\,\\overline z</span>.</p><p>Módulos: <span class=\"tex\">r^3=64\\Rightarrow r=4</span>. Argumentos: <span class=\"tex\">4\\theta=\\frac{\\pi}{4}-\\theta+2k\\pi\\Rightarrow\\theta=\\frac{\\pi}{20}+\\frac{2k\\pi}{5}</span>, o sea <span class=\"tex\">\\frac{\\pi}{20},\\frac{9\\pi}{20},\\frac{17\\pi}{20},\\frac{25\\pi}{20},\\frac{33\\pi}{20}</span>.</p><p>El primer cuadrante es <span class=\"tex\">0&lt;\\theta&lt;\\frac{\\pi}{2}=\\frac{10\\pi}{20}</span>: cumplen <span class=\"tex\">\\frac{\\pi}{20}</span> y <span class=\"tex\">\\frac{9\\pi}{20}</span>. Son 2. La correcta es la (B).</p><p>(C) <span class=\"tex\">1</span> y (D) <span class=\"tex\">3</span> no coinciden con el recuento, y (A) <span class=\"tex\">4</span> cuenta más soluciones de las que hay en ese cuadrante.</p>"
 }
]);

registerExercises('algebra-segundo-parcial', '8', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 4 · ej. 7</span>Considerá el polinomio <span class=\"tex\">P(x)=mx^4-5x^3+8n</span>, con <span class=\"tex\">n,m\\in\\mathbb{R}</span>. Indicá los valores de <span class=\"tex\">n</span> y <span class=\"tex\">m</span> de modo tal que <span class=\"tex\">P</span> tenga resto 5 al dividirlo por el polinomio <span class=\"tex\">(x+1)</span> y resto 20 al dividirlo por <span class=\"tex\">(x-2)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">m=\\frac{1}{2}</span> y <span class=\"tex\">n=-4</span>",
   "<span class=\"tex\">m=-4</span> y <span class=\"tex\">n=-\\frac{1}{2}</span>",
   "<span class=\"tex\">m=4</span> y <span class=\"tex\">n=-\\frac{1}{2}</span>",
   "<span class=\"tex\">m=-\\frac{1}{2}</span> y <span class=\"tex\">n=4</span>"
  ],
  "c": 2,
  "ex": "<p>Teorema del Resto: el resto de dividir por <span class=\"tex\">(x-a)</span> es <span class=\"tex\">P(a)</span>. Entonces <span class=\"tex\">P(-1)=5</span> y <span class=\"tex\">P(2)=20</span>.</p><p><span class=\"tex\">P(-1)=m(-1)^4-5(-1)^3+8n=m+5+8n=5\\Rightarrow m=-8n</span>. <span class=\"tex\">P(2)=16m-40+8n=20\\Rightarrow16m+8n=60</span>.</p><p>Reemplazo <span class=\"tex\">m=-8n</span>: <span class=\"tex\">-128n+8n=60\\Rightarrow n=-\\frac12</span> y <span class=\"tex\">m=4</span>. Control: <span class=\"tex\">P(2)=64-40-4=20</span>. La correcta es la (C).</p><p>(A), (B) y (D) no cumplen la primera condición <span class=\"tex\">m+8n=0</span>: (A) da <span class=\"tex\">\\frac12-32</span>, (B) da <span class=\"tex\">-4-4</span> y (D) da <span class=\"tex\">-\\frac12+32</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 9 · ej. 7</span>Considerá el polinomio <span class=\"tex\">P(x)=mx^4+5x^3+6n</span>, con <span class=\"tex\">n,m\\in\\mathbb{R}</span>. Indicá los valores de <span class=\"tex\">n</span> y <span class=\"tex\">m</span> de modo tal que <span class=\"tex\">P</span> tenga resto <span class=\"tex\">-5</span> al dividirlo por el polinomio <span class=\"tex\">(x+1)</span> y resto 100 al dividirlo por <span class=\"tex\">(x-2)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">m=-\\frac{2}{3}</span> y <span class=\"tex\">n=-4</span>",
   "<span class=\"tex\">m=\\frac{2}{3}</span> y <span class=\"tex\">n=4</span>",
   "<span class=\"tex\">m=-4</span> y <span class=\"tex\">n=\\frac{2}{3}</span>",
   "<span class=\"tex\">m=4</span> y <span class=\"tex\">n=-\\frac{2}{3}</span>"
  ],
  "c": 3,
  "ex": "<p>Teorema del Resto: <span class=\"tex\">P(-1)=-5</span> y <span class=\"tex\">P(2)=100</span>.</p><p><span class=\"tex\">P(-1)=m-5+6n=-5\\Rightarrow m=-6n</span>. <span class=\"tex\">P(2)=16m+40+6n=100\\Rightarrow16m+6n=60</span>. Reemplazo: <span class=\"tex\">-96n+6n=60\\Rightarrow n=-\\frac23</span> y <span class=\"tex\">m=4</span>. Control: <span class=\"tex\">P(2)=64+40-4=100</span>.</p><p>La correcta es la (D). (A) y (B) no cumplen <span class=\"tex\">m+6n=0</span>. (C) <span class=\"tex\">m=-4</span>, <span class=\"tex\">n=\\frac23</span> sí cumple <span class=\"tex\">m+6n=0</span> (es la trampa del signo), pero entonces <span class=\"tex\">P(2)=-64+40+4=-20\\neq100</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 12 · ej. 3</span>Considerá el polinomio <span class=\"tex\">P(x) = mx^4 - 5x^3 + 8n</span>, con <span class=\"tex\">n, m \\in \\mathbb{R}</span>. Indicá los valores de <span class=\"tex\">n</span> y <span class=\"tex\">m</span> de modo tal que <span class=\"tex\">P</span> tenga resto <span class=\"tex\">5</span> al dividirlo por el polinomio <span class=\"tex\">(x+1)</span> y resto <span class=\"tex\">20</span> al dividirlo por <span class=\"tex\">(x-2)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">m = \\frac{1}{2}</span> y <span class=\"tex\">n = -4</span>",
   "<span class=\"tex\">m = -4</span> y <span class=\"tex\">n = -\\frac{1}{2}</span>",
   "<span class=\"tex\">m = 4</span> y <span class=\"tex\">n = -\\frac{1}{2}</span>",
   "<span class=\"tex\">m = -\\frac{1}{2}</span> y <span class=\"tex\">n = 4</span>"
  ],
  "c": 2,
  "ex": "<p>Mismo ejercicio que otro tema, con las opciones en el mismo orden. <span class=\"tex\">P(-1)=5</span> y <span class=\"tex\">P(2)=20</span>.</p><p><span class=\"tex\">m+5+8n=5\\Rightarrow m=-8n</span>; <span class=\"tex\">16m-40+8n=20\\Rightarrow16m+8n=60</span>. Entonces <span class=\"tex\">-120n=60</span>, <span class=\"tex\">n=-\\frac12</span> y <span class=\"tex\">m=4</span>. La correcta es la (C).</p><p>(A) <span class=\"tex\">\\frac12-32\\neq0</span>, (B) <span class=\"tex\">-4-4\\neq0</span> y (D) <span class=\"tex\">-\\frac12+32\\neq0</span>: las tres fallan en <span class=\"tex\">m+8n=0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 11 · ej. 3</span>Considerá el polinomio <span class=\"tex\">P(x) = mx^4 + 5x^3 + 6n</span>, con <span class=\"tex\">n, m \\in \\mathbb{R}</span>. Indicá los valores de <span class=\"tex\">n</span> y <span class=\"tex\">m</span> de modo tal que <span class=\"tex\">P</span> tenga resto <span class=\"tex\">-5</span> al dividirlo por el polinomio <span class=\"tex\">(x+1)</span> y resto <span class=\"tex\">100</span> al dividirlo por <span class=\"tex\">(x-2)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">m = -\\frac{2}{3}</span> y <span class=\"tex\">n = -4</span>",
   "<span class=\"tex\">m = \\frac{2}{3}</span> y <span class=\"tex\">n = 4</span>",
   "<span class=\"tex\">m = -4</span> y <span class=\"tex\">n = \\frac{2}{3}</span>",
   "<span class=\"tex\">m = 4</span> y <span class=\"tex\">n = -\\frac{2}{3}</span>"
  ],
  "c": 3,
  "ex": "<p>Mismo ejercicio que otro tema. <span class=\"tex\">P(-1)=-5</span> y <span class=\"tex\">P(2)=100</span> dan <span class=\"tex\">m+6n=0</span> y <span class=\"tex\">16m+6n=60</span>.</p><p>Restando, <span class=\"tex\">15m=60</span>, así que <span class=\"tex\">m=4</span> y <span class=\"tex\">n=-\\frac23</span>. La correcta es la (D).</p><p>(A) y (B) no cumplen <span class=\"tex\">m+6n=0</span>. (C) <span class=\"tex\">m=-4</span>, <span class=\"tex\">n=\\frac23</span> cumple la primera ecuación pero da <span class=\"tex\">P(2)=-20\\neq100</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 7</span>Considerá los polinomios <span class=\"tex\">P(x)=x^4+3x^3+2x^2+a</span> y <span class=\"tex\">Q(x)=x^2-2x-12</span>, donde <span class=\"tex\">a\\in\\mathbb{R}</span>. Se sabe que <span class=\"tex\">P(x)</span> es divisible por <span class=\"tex\">(x+5)</span>. Indicá la única opción que muestra el polinomio resto de la división de <span class=\"tex\">P(x)</span> por <span class=\"tex\">Q(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">0</span>",
   "<span class=\"tex\">-6x+456</span>",
   "<span class=\"tex\">-300</span>",
   "<span class=\"tex\">108x-12</span>"
  ],
  "c": 3,
  "ex": "<p>Tema de polinomios (sección 8, resto y divisibilidad). <span class=\"tex\">P(-5)=0</span> da <span class=\"tex\">a=-300</span>. Al dividir <span class=\"tex\">x^4+3x^3+2x^2-300</span> por <span class=\"tex\">x^2-2x-12</span> el cociente es <span class=\"tex\">x^2+5x+24</span> y el resto <span class=\"tex\">108x-12</span>. La correcta es la (D).</p><p>(A) <span class=\"tex\">0</span> diría que <span class=\"tex\">Q</span> divide a <span class=\"tex\">P</span>. (B) y (C) no salen de la división (<span class=\"tex\">-300</span> es sólo el término independiente).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 1 · ej. 7</span>Considerá los polinomios <span class=\"tex\">P(x)=x^4+x^3-x^2-26x+a</span> y <span class=\"tex\">Q(x)=x^2-3x-11</span>, donde <span class=\"tex\">a\\in\\mathbb{R}</span>. Se sabe que <span class=\"tex\">P(x)</span> es divisible por <span class=\"tex\">(x+4)</span>. Indicá la única opción que muestra el polinomio resto de la división de <span class=\"tex\">P(x)</span> por <span class=\"tex\">Q(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">84x-38</span>",
   "<span class=\"tex\">0</span>",
   "<span class=\"tex\">-280</span>",
   "<span class=\"tex\">-60x-156</span>"
  ],
  "c": 0,
  "ex": "<p>Divisible por <span class=\"tex\">(x+4)</span> significa <span class=\"tex\">P(-4)=0</span>: <span class=\"tex\">256-64-16+104+a=0\\Rightarrow a=-280</span>. Entonces <span class=\"tex\">P(x)=x^4+x^3-x^2-26x-280</span>.</p><p>Divido por <span class=\"tex\">Q(x)=x^2-3x-11</span>. Primer término <span class=\"tex\">x^2</span>: <span class=\"tex\">x^2Q=x^4-3x^3-11x^2</span>; resto parcial <span class=\"tex\">4x^3+10x^2-26x-280</span>. Segundo término <span class=\"tex\">4x</span>: <span class=\"tex\">4xQ=4x^3-12x^2-44x</span>; resto parcial <span class=\"tex\">22x^2+18x-280</span>. Tercer término <span class=\"tex\">22</span>: <span class=\"tex\">22Q=22x^2-66x-242</span>; resto <span class=\"tex\">84x-38</span>.</p><p>Control: <span class=\"tex\">(x^2+4x+22)(x^2-3x-11)+84x-38=x^4+x^3-x^2-26x-280</span>. La correcta es la (A).</p><p>(B) <span class=\"tex\">0</span> no: <span class=\"tex\">Q</span> no divide a <span class=\"tex\">P</span>. (C) <span class=\"tex\">-280</span> es sólo el valor de <span class=\"tex\">a</span>. (D) <span class=\"tex\">-60x-156</span> no sale de la división.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 7</span>Indicá la opción que muestra el valor de <span class=\"tex\">a\\in\\mathbb{R}</span> de manera tal que <span class=\"tex\">x=-5</span> sea raíz múltiple del polinomio <span class=\"tex\">P(x)=(x^3+2x^2-55x-15a)(2x-30a)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">-\\frac{1}{3}</span>",
   "<span class=\"tex\">-\\frac{1}{6}</span>",
   "<span class=\"tex\">\\frac{40}{3}</span>",
   "<span class=\"tex\">\\frac{1}{6}</span>"
  ],
  "c": 2,
  "ex": "<p>Con <span class=\"tex\">P=f(x)\\cdot g(x)</span>, <span class=\"tex\">f=x^3+2x^2-55x-15a</span> y <span class=\"tex\">g=2x-30a</span>. Primero <span class=\"tex\">P(-5)=0</span>: <span class=\"tex\">f(-5)=-125+50+275-15a=200-15a</span> y <span class=\"tex\">g(-5)=-10-30a</span>. Se anula alguno: <span class=\"tex\">a=\\frac{40}{3}</span> (anula <span class=\"tex\">f</span>) o <span class=\"tex\">a=-\\frac13</span> (anula <span class=\"tex\">g</span>).</p><p>Una raíz es <strong>múltiple</strong> si anula también la derivada, o si aparece como raíz en los dos factores.</p><p>Con <span class=\"tex\">a=-\\frac13</span>: <span class=\"tex\">g=2x+10=2(x+5)</span> tiene la raíz <span class=\"tex\">-5</span> simple, y <span class=\"tex\">f(-5)=200+5\\neq0</span>, así que <span class=\"tex\">-5</span> es raíz <em>simple</em> de <span class=\"tex\">P</span>. Con <span class=\"tex\">a=\\frac{40}{3}</span>: <span class=\"tex\">f(-5)=0</span> y <span class=\"tex\">f'(x)=3x^2+4x-55</span>, <span class=\"tex\">f'(-5)=75-20-55=0</span>; entonces <span class=\"tex\">-5</span> es raíz doble de <span class=\"tex\">f</span> (y <span class=\"tex\">g(-5)=-410\\neq0</span>). Es raíz múltiple de <span class=\"tex\">P</span>.</p><p>La correcta es la (C). (A) <span class=\"tex\">-\\frac13</span> es la trampa: es raíz, pero simple. (B) <span class=\"tex\">-\\frac16</span> y (D) <span class=\"tex\">\\frac16</span> ni siquiera hacen que <span class=\"tex\">-5</span> sea raíz: <span class=\"tex\">f(-5)\\neq0</span> y <span class=\"tex\">g(-5)\\neq0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 5 · ej. 7</span>Indicá la opción que muestra el valor de <span class=\"tex\">a\\in\\mathbb{R}</span> de manera tal que <span class=\"tex\">x=-4</span> sea raíz múltiple del polinomio <span class=\"tex\">P(x)=(2x^3+14x^2+16x-6a)(2x-6a)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\frac{2}{3}</span>",
   "<span class=\"tex\">-\\frac{4}{3}</span>",
   "<span class=\"tex\">\\frac{16}{3}</span>",
   "<span class=\"tex\">-\\frac{16}{3}</span>"
  ],
  "c": 2,
  "ex": "<p><span class=\"tex\">P=f\\cdot g</span> con <span class=\"tex\">f=2x^3+14x^2+16x-6a</span> y <span class=\"tex\">g=2x-6a</span>. Evalúo en <span class=\"tex\">-4</span>: <span class=\"tex\">f(-4)=-128+224-64-6a=32-6a</span> y <span class=\"tex\">g(-4)=-8-6a</span>. Se anula <span class=\"tex\">f</span> con <span class=\"tex\">a=\\frac{16}{3}</span> y se anula <span class=\"tex\">g</span> con <span class=\"tex\">a=-\\frac43</span>.</p><p>Con <span class=\"tex\">a=-\\frac43</span>: <span class=\"tex\">g=2x+8</span> da una raíz simple en <span class=\"tex\">-4</span> y <span class=\"tex\">f(-4)=40\\neq0</span>: raíz simple de <span class=\"tex\">P</span>. Con <span class=\"tex\">a=\\frac{16}{3}</span>: <span class=\"tex\">f'(x)=6x^2+28x+16</span>, <span class=\"tex\">f'(-4)=96-112+16=0</span>, así que <span class=\"tex\">-4</span> es raíz doble de <span class=\"tex\">f</span> y por lo tanto múltiple de <span class=\"tex\">P</span>.</p><p>La correcta es la (C). (B) <span class=\"tex\">-\\frac43</span> es la trampa (raíz simple). (A) <span class=\"tex\">\\frac23</span> y (D) <span class=\"tex\">-\\frac{16}{3}</span> no anulan ninguno de los dos factores.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 3 · ej. 4</span>Elegí la opción que muestra los polinomios cociente y resto que resultan de dividir <span class=\"tex\">P(x) = x^5 - 3x^4 + 2x^3 + x - 9</span> por <span class=\"tex\">Q(x) = x^2 - 2x + 5</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Cociente: <span class=\"tex\">x^3 - x^2 - 5x - 5</span>. Resto: <span class=\"tex\">16x+16</span>",
   "Cociente: <span class=\"tex\">x^3 - x^2 - 5x - 5</span>. Resto: <span class=\"tex\">-16x-16</span>",
   "Cociente: <span class=\"tex\">x^3 + x^2 + 5x + 5</span>. Resto: <span class=\"tex\">x^2-2x+5</span>",
   "Cociente: <span class=\"tex\">16x+16</span>. Resto: <span class=\"tex\">x^3-x^2-5x-5</span>"
  ],
  "c": 0,
  "ex": "<p>División larga de <span class=\"tex\">P=x^5-3x^4+2x^3+0x^2+x-9</span> por <span class=\"tex\">Q=x^2-2x+5</span> (conviene escribir el <span class=\"tex\">0x^2</span>).</p><p><span class=\"tex\">x^3</span>: <span class=\"tex\">x^3Q=x^5-2x^4+5x^3</span>; queda <span class=\"tex\">-x^4-3x^3+0x^2+x-9</span>. <span class=\"tex\">-x^2</span>: <span class=\"tex\">-x^2Q=-x^4+2x^3-5x^2</span>; queda <span class=\"tex\">-5x^3+5x^2+x-9</span>. <span class=\"tex\">-5x</span>: <span class=\"tex\">-5xQ=-5x^3+10x^2-25x</span>; queda <span class=\"tex\">-5x^2+26x-9</span>. <span class=\"tex\">-5</span>: <span class=\"tex\">-5Q=-5x^2+10x-25</span>; queda <span class=\"tex\">16x+16</span>, de grado menor que 2.</p><p>Cociente <span class=\"tex\">x^3-x^2-5x-5</span> y resto <span class=\"tex\">16x+16</span>. La correcta es la (A).</p><p>(B) tiene el resto con el signo cambiado: al multiplicar de nuevo no recompone a <span class=\"tex\">P</span>. (C) tiene el cociente con signos cambiados y un resto igual a <span class=\"tex\">Q</span> (un resto no puede tener el grado del divisor). (D) intercambia cociente y resto.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 5 · ej. 8</span>Considerá <span class=\"tex\">C(x)</span> el polinomio cociente de la división entre <span class=\"tex\">P(x) = x^4 - 5x^3 + 5x^2 - 5x + 4</span> y <span class=\"tex\">Q(x) = x^2+1</span>. Elegí la única opción que muestra el polinomio <span class=\"tex\">-2 \\cdot [C(x)]^2</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">x^2 - 5x + 4</span>",
   "<span class=\"tex\">x^4 - 25x^2 + 16</span>",
   "<span class=\"tex\">-2x^4 + 50x^2 - 32</span>",
   "<span class=\"tex\">-2x^4 + 20x^3 - 66x^2 + 80x - 32</span>"
  ],
  "c": 3,
  "ex": "<p>Divido <span class=\"tex\">P=x^4-5x^3+5x^2-5x+4</span> por <span class=\"tex\">Q=x^2+1</span>. <span class=\"tex\">x^2</span>: <span class=\"tex\">x^2Q=x^4+x^2</span>; queda <span class=\"tex\">-5x^3+4x^2-5x+4</span>. <span class=\"tex\">-5x</span>: <span class=\"tex\">-5xQ=-5x^3-5x</span>; queda <span class=\"tex\">4x^2+4</span>. <span class=\"tex\">4</span>: <span class=\"tex\">4Q=4x^2+4</span>; resto <span class=\"tex\">0</span>. El cociente es <span class=\"tex\">C=x^2-5x+4</span>.</p><p><span class=\"tex\">C^2=(x^2-5x+4)^2=x^4-10x^3+(25+8)x^2-40x+16=x^4-10x^3+33x^2-40x+16</span>. Multiplico por <span class=\"tex\">-2</span>: <span class=\"tex\">-2x^4+20x^3-66x^2+80x-32</span>. La correcta es la (D).</p><p>(A) es <span class=\"tex\">C</span> sin elevar. (B) y (C) salen de elevar al cuadrado término a término, y además con el signo de <span class=\"tex\">25x^2</span> cambiado (<span class=\"tex\">x^4-25x^2+16</span>); pero <span class=\"tex\">(a+b+c)^2</span> tiene también los dobles productos y no es <span class=\"tex\">a^2+b^2+c^2</span>.</p>"
 }
]);

registerExercises('algebra-segundo-parcial', '9', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 4 · ej. 4</span>Considerá el polinomio <span class=\"tex\">P(x)\\in\\mathbb{R}[x]</span> de grado mínimo que cumple las siguientes condiciones: <span class=\"tex\">P(-i)=16</span>, <span class=\"tex\">P</span> es divisible por <span class=\"tex\">(x^2+8)</span> y <span class=\"tex\">-5i</span> es una raíz simple de <span class=\"tex\">P</span>. Indicá cuál de las opciones muestra el término independiente de <span class=\"tex\">P</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\frac{400}{21}</span>",
   "<span class=\"tex\">200</span>",
   "<span class=\"tex\">-40i</span>",
   "<span class=\"tex\">\\frac{2}{21}</span>"
  ],
  "c": 0,
  "ex": "<p><span class=\"tex\">P</span> es real, así que si <span class=\"tex\">-5i</span> es raíz, también lo es su conjugado <span class=\"tex\">5i</span>. Además es divisible por <span class=\"tex\">x^2+8</span>. El de menor grado: <span class=\"tex\">P=a(x+5i)(x-5i)(x^2+8)=a(x^2+25)(x^2+8)</span>, de grado 4.</p><p>Uso <span class=\"tex\">P(-i)=16</span>: <span class=\"tex\">(-i)^2=-1</span>, entonces <span class=\"tex\">a(-1+25)(-1+8)=a\\cdot24\\cdot7=168a=16\\Rightarrow a=\\frac{2}{21}</span>.</p><p>El término independiente es <span class=\"tex\">P(0)=a\\cdot25\\cdot8=200a=\\dfrac{400}{21}</span>. La correcta es la (A).</p><p>(B) <span class=\"tex\">200</span> es el producto <span class=\"tex\">25\\cdot8</span>, sin multiplicar por <span class=\"tex\">a</span>. (C) <span class=\"tex\">-40i</span> no es posible: un polinomio real tiene el término independiente real. (D) <span class=\"tex\">\\frac{2}{21}</span> es sólo el valor de <span class=\"tex\">a</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 1 · ej. 7</span>Considerá el polinomio <span class=\"tex\">P(x)\\in\\mathbb{R}[x]</span> de grado mínimo que cumple las siguientes condiciones: <span class=\"tex\">P(-i)=2</span>, <span class=\"tex\">P</span> es divisible por <span class=\"tex\">(x^2+6)</span> y <span class=\"tex\">-5i</span> es una raíz simple de <span class=\"tex\">P</span>. Indicá cuál de las opciones muestra el término independiente de <span class=\"tex\">P</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">150</span>",
   "<span class=\"tex\">-30i</span>",
   "<span class=\"tex\">\\frac{1}{60}</span>",
   "<span class=\"tex\">\\frac{5}{2}</span>"
  ],
  "c": 3,
  "ex": "<p>Igual que el anterior: <span class=\"tex\">-5i</span> raíz implica <span class=\"tex\">5i</span> raíz, y el factor <span class=\"tex\">x^2+6</span>. Grado mínimo: <span class=\"tex\">P=a(x^2+25)(x^2+6)</span>.</p><p><span class=\"tex\">P(-i)=a(-1+25)(-1+6)=a\\cdot24\\cdot5=120a=2\\Rightarrow a=\\frac{1}{60}</span>.</p><p>Término independiente: <span class=\"tex\">P(0)=a\\cdot25\\cdot6=150a=\\dfrac{150}{60}=\\dfrac52</span>. La correcta es la (D).</p><p>(A) <span class=\"tex\">150</span> es <span class=\"tex\">25\\cdot6</span> sin el factor <span class=\"tex\">a</span>. (B) <span class=\"tex\">-30i</span> no puede ser: el término independiente de un polinomio real es real. (C) <span class=\"tex\">\\frac1{60}</span> es sólo <span class=\"tex\">a</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 5 · ej. 7</span>Considerá <span class=\"tex\">P(x) \\in \\mathbb{Q}[x]</span> un polinomio de grado mínimo tal que <span class=\"tex\">P(\\sqrt{7}) = 0</span>, <span class=\"tex\">-i</span> es raíz doble y <span class=\"tex\">P(-1) = 72</span>. Elegí la única opción que muestra un polinomio <span class=\"tex\">P</span> que verifica todas las condiciones enunciadas. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">P(x) = x^6 - 5x^4 - 13x^2 - 7</span>",
   "<span class=\"tex\">P(x) = -3x^6 + 15x^4 + 39x^2 + 21</span>",
   "<span class=\"tex\">P(x) = x^4 - 6x^2 - 7</span>",
   "<span class=\"tex\">P(x) = 3x^6 - 15x^4 - 39x^2 - 21</span>"
  ],
  "c": 1,
  "ex": "<p><span class=\"tex\">P\\in\\mathbb{Q}[x]</span> con raíz <span class=\"tex\">\\sqrt7</span>: tiene que tener también <span class=\"tex\">-\\sqrt7</span> (el conjugado irracional). Con <span class=\"tex\">-i</span> raíz doble: también <span class=\"tex\">i</span> doble. Grado mínimo: <span class=\"tex\">P=a(x-\\sqrt7)(x+\\sqrt7)(x-i)^2(x+i)^2=a(x^2-7)(x^2+1)^2</span>, de grado 6.</p><p><span class=\"tex\">(x^2+1)^2=x^4+2x^2+1</span> y <span class=\"tex\">(x^2-7)(x^4+2x^2+1)=x^6-5x^4-13x^2-7</span>. Con <span class=\"tex\">P(-1)=72</span>: <span class=\"tex\">a(1-7)(1+1)^2=-24a=72\\Rightarrow a=-3</span>. Entonces <span class=\"tex\">P=-3x^6+15x^4+39x^2+21</span>.</p><p>La correcta es la (B). (A) es <span class=\"tex\">a=1</span>: <span class=\"tex\">P(-1)=-24\\neq72</span>. (D) es <span class=\"tex\">a=3</span>: <span class=\"tex\">P(-1)=-72</span>. (C) es de grado 4 con <span class=\"tex\">\\pm i</span> simples (<span class=\"tex\">x^4-6x^2-7=(x^2-7)(x^2+1)</span>): no cumple que <span class=\"tex\">-i</span> sea doble.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 8</span>Considerá <span class=\"tex\">P(x)\\in\\mathbb{R}[x]</span> un polinomio de grado mínimo tal que <span class=\"tex\">P(\\sqrt{7})=P(-\\sqrt{7})=0</span>, <span class=\"tex\">-i</span> es raíz doble y <span class=\"tex\">P(-4)=-7803</span>. Elegí la única opción que muestra un polinomio que cumple simultáneamente con todo lo enunciado. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">P(x)=-3x^6+15x^4+39x^2+21</span>",
   "<span class=\"tex\">P(x)=x^4-6x^2-7</span>",
   "<span class=\"tex\">P(x)=-3x^4+18x^2+21</span>",
   "<span class=\"tex\">P(x)=x^6-5x^4-13x^2-7</span>"
  ],
  "c": 0,
  "ex": "<p>Tema de polinomios (sección 9, grado mínimo). Con raíces <span class=\"tex\">\\pm\\sqrt7</span> y <span class=\"tex\">\\pm i</span> dobles, <span class=\"tex\">P=a(x^2-7)(x^2+1)^2</span>, y <span class=\"tex\">P(-4)=2601a=-7803</span> da <span class=\"tex\">a=-3</span>: <span class=\"tex\">P=-3x^6+15x^4+39x^2+21</span>. La correcta es la (A).</p><p>(B) y (C) son de grado 4: <span class=\"tex\">\\pm i</span> quedarían simples. (D) es <span class=\"tex\">a=1</span> y da <span class=\"tex\">P(-4)=2601</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 1 · ej. 8</span>Considerá <span class=\"tex\">P(x)\\in\\mathbb{R}[x]</span> un polinomio de grado mínimo tal que <span class=\"tex\">P(\\sqrt{5})=P(-\\sqrt{5})=0</span>, <span class=\"tex\">-i</span> es raíz doble y <span class=\"tex\">P(-3)=1600</span>. Elegí la única opción que muestra un polinomio que cumple simultáneamente con todo lo enunciado. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">P(x)=x^4-4x^2-5</span>",
   "<span class=\"tex\">P(x)=4x^6-12x^4-36x^2-20</span>",
   "<span class=\"tex\">P(x)=4x^4-16x^2-20</span>",
   "<span class=\"tex\">P(x)=x^6-3x^4-9x^2-5</span>"
  ],
  "c": 1,
  "ex": "<p>Raíces <span class=\"tex\">\\pm\\sqrt5</span> y <span class=\"tex\">\\pm i</span> (doble): <span class=\"tex\">P=a(x^2-5)(x^2+1)^2=a(x^6-3x^4-9x^2-5)</span>, de grado 6.</p><p>Con <span class=\"tex\">P(-3)=1600</span>: <span class=\"tex\">a(9-5)(9+1)^2=a\\cdot4\\cdot100=400a=1600\\Rightarrow a=4</span>. Entonces <span class=\"tex\">P=4x^6-12x^4-36x^2-20</span>, la (B).</p><p>(A) <span class=\"tex\">x^4-4x^2-5</span> y (C) <span class=\"tex\">4x^4-16x^2-20</span> son de grado 4 y tienen <span class=\"tex\">\\pm i</span> simples. (D) es <span class=\"tex\">a=1</span> y da <span class=\"tex\">P(-3)=400\\neq1600</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 4 · ej. 4</span>Considerá <span class=\"tex\">P</span> el polinomio de mínimo grado, con coeficientes reales que tiene a <span class=\"tex\">-1+2i</span> como una de sus raíces con multiplicidad <span class=\"tex\">2</span>; <span class=\"tex\">x=-5</span> como raíz simple y <span class=\"tex\">x=0</span> como raíz triple. Indicá cuál debe ser su coeficiente principal para que se cumpla que <span class=\"tex\">P(-2i)=10-91i</span> <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\frac{1}{2}</span>",
   "<span class=\"tex\">-2i</span>",
   "<span class=\"tex\">\\frac{1}{8}</span>",
   "<span class=\"tex\">-\\frac{1}{64}</span>"
  ],
  "c": 2,
  "ex": "<p>Con coeficientes reales, si <span class=\"tex\">-1+2i</span> es raíz doble también lo es <span class=\"tex\">-1-2i</span>. Grado mínimo: <span class=\"tex\">P=a(x+1-2i)^2(x+1+2i)^2(x+5)x^3</span> (grado 8).</p><p>Evalúo en <span class=\"tex\">x=-2i</span>: <span class=\"tex\">(x+1-2i)=1-4i</span> y <span class=\"tex\">(x+1+2i)=1</span>; <span class=\"tex\">(x+5)=5-2i</span>; <span class=\"tex\">x^3=(-2i)^3=-8i^3=8i</span>. Entonces <span class=\"tex\">P(-2i)=a(1-4i)^2\\cdot1\\cdot(5-2i)\\cdot8i</span>.</p><p><span class=\"tex\">(1-4i)^2=-15-8i</span>; <span class=\"tex\">(-15-8i)(5-2i)=-75+30i-40i+16i^2=-91-10i</span>; <span class=\"tex\">(-91-10i)\\cdot8i=-728i+80=80-728i=8(10-91i)</span>. Igualo <span class=\"tex\">a\\cdot8(10-91i)=10-91i\\Rightarrow a=\\frac18</span>. La correcta es la (C).</p><p>(A) <span class=\"tex\">\\frac12</span> y (D) <span class=\"tex\">-\\frac1{64}</span> no cumplen. (B) <span class=\"tex\">-2i</span> no puede ser: con coeficientes reales el coeficiente principal es real.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 2 · ej. 8</span>Indicá cuál de las siguientes opciones muestra la factorización en <span class=\"tex\">\\mathbb{R}</span> del polinomio <span class=\"tex\">P(x)=(x^2-6x+5)(x^2+9)+24x</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(x^2+5)(x-3)^2</span>",
   "<span class=\"tex\">(x-\\sqrt{5}i)(x+\\sqrt{5}i)(x-3)^2</span>",
   "<span class=\"tex\">x(x^2+5)(x-1)(x^2+9)</span>",
   "<span class=\"tex\">(x-5)(x-1)(x-3i)(x+3i)</span>"
  ],
  "c": 0,
  "ex": "<p>Desarrollo: <span class=\"tex\">(x^2-6x+5)(x^2+9)=x^4-6x^3+14x^2-54x+45</span>, y sumando <span class=\"tex\">24x</span> queda <span class=\"tex\">P=x^4-6x^3+14x^2-30x+45</span>.</p><p>Gauss: las raíces racionales posibles son divisores de <span class=\"tex\">45</span>. Probando, <span class=\"tex\">P(3)=81-162+126-90+45=0</span>. Divido por <span class=\"tex\">(x-3)</span> dos veces y queda <span class=\"tex\">x^2+5</span>, así que <span class=\"tex\">P=(x-3)^2(x^2+5)</span>.</p><p>En <span class=\"tex\">\\mathbb{R}</span> el factor <span class=\"tex\">x^2+5</span> no se factoriza (no tiene raíces reales). La correcta es la (A).</p><p>(B) es la factorización en <span class=\"tex\">\\mathbb{C}</span>, no en <span class=\"tex\">\\mathbb{R}</span> (aparecen <span class=\"tex\">\\pm\\sqrt5i</span>). (C) es de grado 6 y tiene la raíz <span class=\"tex\">0</span>, pero <span class=\"tex\">P(0)=45\\neq0</span>. (D) es <span class=\"tex\">(x-5)(x-1)(x-3i)(x+3i)=(x^2-6x+5)(x^2+9)</span>, que no es <span class=\"tex\">P</span> (le falta el <span class=\"tex\">+24x</span>) y además usa factores complejos.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 1 · ej. 8</span>Indicá cuál de las siguientes opciones muestra la factorización en <span class=\"tex\">\\mathbb{R}</span> del polinomio <span class=\"tex\">P(x)=(x^2+5)(x^2-6x+9)-24x</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(x-\\sqrt{5}i)(x+\\sqrt{5}i)(x-3)^2</span>",
   "<span class=\"tex\">x(x^2+5)(x-3)^2</span>",
   "<span class=\"tex\">(x-5)(x-1)(x^2+9)</span>",
   "<span class=\"tex\">(x-5)(x-1)(x-3i)(x+3i)</span>"
  ],
  "c": 2,
  "ex": "<p>Desarrollo: <span class=\"tex\">(x^2+5)(x^2-6x+9)=x^4-6x^3+14x^2-30x+45</span>, y restando <span class=\"tex\">24x</span> queda <span class=\"tex\">P=x^4-6x^3+14x^2-54x+45</span>.</p><p>Gauss con los divisores de <span class=\"tex\">45</span>: <span class=\"tex\">P(1)=1-6+14-54+45=0</span> y <span class=\"tex\">P(5)=625-750+350-270+45=0</span>. Divido por <span class=\"tex\">(x-1)</span> y por <span class=\"tex\">(x-5)</span>: queda <span class=\"tex\">x^2+9</span>. Entonces <span class=\"tex\">P=(x-1)(x-5)(x^2+9)</span>.</p><p>En <span class=\"tex\">\\mathbb{R}</span>, <span class=\"tex\">x^2+9</span> no se factoriza. La correcta es la (C).</p><p>(A) es la factorización del polinomio de <span class=\"tex\">(x-3)^2(x^2+5)</span> (el del ejercicio parecido) y además usa números complejos. (B) tiene el factor <span class=\"tex\">x</span>, pero <span class=\"tex\">P(0)=45\\neq0</span>. (D) usa <span class=\"tex\">(x-3i)(x+3i)</span>: es la factorización en <span class=\"tex\">\\mathbb{C}</span>, no en <span class=\"tex\">\\mathbb{R}</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 06/11/2024 · tema 3 · ej. 3</span>Considerá el polinomio <span class=\"tex\">P(x) = x^5 - 4x^4 - 4x^3 + 16x^2 - 5x + 20</span>. Si <span class=\"tex\">-i</span> es raíz de <span class=\"tex\">P</span>, elegí la opción que muestra su factorización en <span class=\"tex\">\\mathbb{C}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(x-4)(x^2+5)(x^2+1)</span>",
   "<span class=\"tex\">(x-4)(x-\\sqrt{5})(x+\\sqrt{5})(x-i)(x+i)</span>",
   "<span class=\"tex\">(x-4)(x^2-5)(x-i)(x+i)</span>",
   "<span class=\"tex\">(x-4)(x-\\sqrt{5})(x-\\sqrt{5})(x^2+1)</span>"
  ],
  "c": 1,
  "ex": "<p>Si <span class=\"tex\">-i</span> es raíz de un polinomio real, <span class=\"tex\">i</span> también, y <span class=\"tex\">(x-i)(x+i)=x^2+1</span> divide a <span class=\"tex\">P</span>. Agrupo <span class=\"tex\">P=x^5-4x^4-4x^3+16x^2-5x+20=x^4(x-4)-4x^2(x-4)-5(x-4)=(x-4)(x^4-4x^2-5)</span>.</p><p><span class=\"tex\">x^4-4x^2-5=(x^2-5)(x^2+1)</span> (con <span class=\"tex\">t=x^2</span>: <span class=\"tex\">t^2-4t-5=(t-5)(t+1)</span>). Entonces <span class=\"tex\">P=(x-4)(x^2-5)(x^2+1)</span>, y en <span class=\"tex\">\\mathbb{C}</span> se factoriza del todo: <span class=\"tex\">(x-4)(x-\\sqrt5)(x+\\sqrt5)(x-i)(x+i)</span>. La correcta es la (B).</p><p>(A) tiene <span class=\"tex\">x^2+5</span>, cuyas raíces son <span class=\"tex\">\\pm\\sqrt5i</span>, no <span class=\"tex\">\\pm\\sqrt5</span>. (C) deja <span class=\"tex\">x^2-5</span> sin factorizar: en <span class=\"tex\">\\mathbb{C}</span> no está completa. (D) repite <span class=\"tex\">(x-\\sqrt5)</span> y deja <span class=\"tex\">x^2+1</span> sin factorizar.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 8</span>Considerá el polinomio <span class=\"tex\">P(x)=x^4-19x^2+48</span>. Indicá cuál de las siguientes afirmaciones es la única correcta. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Todas las raíces de <span class=\"tex\">P</span> son racionales.",
   "<span class=\"tex\">P</span> no tiene raíces reales.",
   "<span class=\"tex\">P</span> solo tiene dos raíces no racionales.",
   "La suma de las raíces de <span class=\"tex\">P</span> es igual a 6."
  ],
  "c": 2,
  "ex": "<p>Bicuadrado: con <span class=\"tex\">t=x^2</span>, <span class=\"tex\">t^2-19t+48=0</span>, así que <span class=\"tex\">t=\\frac{19\\pm\\sqrt{361-192}}{2}=\\frac{19\\pm13}{2}=16</span> o <span class=\"tex\">3</span>.</p><p>Entonces <span class=\"tex\">x^2=16\\Rightarrow x=\\pm4</span> (racionales) y <span class=\"tex\">x^2=3\\Rightarrow x=\\pm\\sqrt3</span> (irracionales). <span class=\"tex\">P=(x-4)(x+4)(x^2-3)</span>.</p><p>(A) es falsa: <span class=\"tex\">\\pm\\sqrt3</span> son irracionales. (B) es falsa: las cuatro raíces son reales. (C) es verdadera: sólo <span class=\"tex\">\\pm\\sqrt3</span> no son racionales. (D) es falsa: la suma es <span class=\"tex\">4-4+\\sqrt3-\\sqrt3=0</span>, no 6. La correcta es la (C).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 5 · ej. 8</span>Considerá el polinomio <span class=\"tex\">P(x)=x^4-27x^2+50</span>. Indicá cuál de las siguientes afirmaciones es la única correcta. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Todas las raíces de <span class=\"tex\">P</span> son racionales.",
   "La suma de las raíces de <span class=\"tex\">P</span> es igual a 0.",
   "<span class=\"tex\">P</span> no tiene raíces reales.",
   "<span class=\"tex\">P</span> solo tiene una raíz real."
  ],
  "c": 1,
  "ex": "<p>Con <span class=\"tex\">t=x^2</span>: <span class=\"tex\">t^2-27t+50=0</span>, <span class=\"tex\">t=\\frac{27\\pm\\sqrt{729-200}}{2}=\\frac{27\\pm23}{2}=25</span> o <span class=\"tex\">2</span>. Raíces: <span class=\"tex\">x=\\pm5</span> y <span class=\"tex\">x=\\pm\\sqrt2</span>.</p><p><span class=\"tex\">P=(x-5)(x+5)(x^2-2)</span> y las cuatro raíces son reales.</p><p>(A) es falsa: <span class=\"tex\">\\pm\\sqrt2</span> son irracionales. (B) es verdadera: la suma de las raíces es <span class=\"tex\">5-5+\\sqrt2-\\sqrt2=0</span>. (C) y (D) son falsas: hay cuatro raíces reales. La correcta es la (B).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 4 · ej. 8</span>Considerá los polinomios y <span class=\"tex\">P(x)=(x^2+81)(x^2-4)</span> y <span class=\"tex\">Q(x)=x^4+13x^2+36</span>. Indicá la opción que contiene una afirmación verdadera acerca de estos polinomios. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(x^2+4)</span> divide a <span class=\"tex\">P</span> y también divide a <span class=\"tex\">Q</span>.",
   "<span class=\"tex\">-2i</span> es raíz simple de <span class=\"tex\">P</span> y raíz de <span class=\"tex\">Q</span>.",
   "<span class=\"tex\">-2i</span> es raíz simple de <span class=\"tex\">P</span> y no es raíz de <span class=\"tex\">Q</span>.",
   "<span class=\"tex\">(x-9i)</span> divide a <span class=\"tex\">P</span> y no divide a <span class=\"tex\">Q</span>."
  ],
  "c": 3,
  "ex": "<p><span class=\"tex\">P=(x^2+81)(x^2-4)</span> tiene raíces <span class=\"tex\">\\pm9i</span> y <span class=\"tex\">\\pm2</span>. <span class=\"tex\">Q=x^4+13x^2+36=(x^2+4)(x^2+9)</span> (con <span class=\"tex\">t=x^2</span>: <span class=\"tex\">t^2+13t+36=(t+4)(t+9)</span>) tiene raíces <span class=\"tex\">\\pm2i</span> y <span class=\"tex\">\\pm3i</span>.</p><p>(A) es falsa: <span class=\"tex\">x^2+4</span> divide a <span class=\"tex\">Q</span>, pero no a <span class=\"tex\">P</span> (las raíces de <span class=\"tex\">P</span> son <span class=\"tex\">\\pm2</span>, no <span class=\"tex\">\\pm2i</span>). (B) y (C) son falsas: <span class=\"tex\">P(-2i)=(-4+81)(-4-4)=-616\\neq0</span>, entonces <span class=\"tex\">-2i</span> no es raíz de <span class=\"tex\">P</span>.</p><p>(D) es verdadera: <span class=\"tex\">P(9i)=(-81+81)(\\dots)=0</span>, así que <span class=\"tex\">(x-9i)</span> divide a <span class=\"tex\">P</span>; y <span class=\"tex\">Q(9i)=(-81+4)(-81+9)\\neq0</span>, así que no divide a <span class=\"tex\">Q</span>. La correcta es la (D).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 9 · ej. 8</span>Considerá los polinomios <span class=\"tex\">P=x^4+85x^2+324</span> y <span class=\"tex\">Q(x)=(x^2+81)(x^2-4)</span>. Indicá la opción que contiene una afirmación verdadera acerca de estos polinomios. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(x^2+4)</span> divide a <span class=\"tex\">P</span> y también divide a <span class=\"tex\">Q</span>.",
   "<span class=\"tex\">-2i</span> es raíz doble de <span class=\"tex\">P</span> y raíz simple de <span class=\"tex\">Q</span>.",
   "<span class=\"tex\">-2i</span> es raíz doble de <span class=\"tex\">P</span> y no es raíz de <span class=\"tex\">Q</span>.",
   "<span class=\"tex\">(x-9i)</span> divide a <span class=\"tex\">P</span> y también divide a <span class=\"tex\">Q</span>."
  ],
  "c": 3,
  "ex": "<p><span class=\"tex\">P=x^4+85x^2+324=(x^2+4)(x^2+81)</span> (porque <span class=\"tex\">4+81=85</span> y <span class=\"tex\">4\\cdot81=324</span>): raíces <span class=\"tex\">\\pm2i</span> y <span class=\"tex\">\\pm9i</span>, todas simples. <span class=\"tex\">Q=(x^2+81)(x^2-4)</span>: raíces <span class=\"tex\">\\pm9i</span> y <span class=\"tex\">\\pm2</span>.</p><p>(A) es falsa: <span class=\"tex\">x^2+4</span> divide a <span class=\"tex\">P</span> pero no a <span class=\"tex\">Q</span>. (B) y (C) son falsas: <span class=\"tex\">-2i</span> es raíz <em>simple</em> de <span class=\"tex\">P</span> (no doble) y <span class=\"tex\">Q(-2i)=(-4+81)(-4-4)\\neq0</span>.</p><p>(D) es verdadera: <span class=\"tex\">P(9i)=0</span> y <span class=\"tex\">Q(9i)=0</span>, así que <span class=\"tex\">(x-9i)</span> divide a los dos. La correcta es la (D).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 11 · ej. 4</span>Considerá los polinomios y <span class=\"tex\">P = x^4 + 85x^2 + 324</span> y <span class=\"tex\">Q(x) = (x^2+81)(x^2-4)</span>. Indicá la opción que contiene una afirmación verdadera acerca de estos polinomios. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(x^2+4)</span> divide a <span class=\"tex\">P</span> y también divide a <span class=\"tex\">Q</span>.",
   "<span class=\"tex\">-2i</span> es raíz doble de <span class=\"tex\">P</span> y raíz simple de <span class=\"tex\">Q</span>.",
   "<span class=\"tex\">-2i</span> es raíz doble de <span class=\"tex\">P</span> y no es raíz de <span class=\"tex\">Q</span>.",
   "<span class=\"tex\">(x-9i)</span> divide a <span class=\"tex\">P</span> y también divide a <span class=\"tex\">Q</span>."
  ],
  "c": 3,
  "ex": "<p>Mismo ejercicio que otro tema: <span class=\"tex\">P=x^4+85x^2+324=(x^2+4)(x^2+81)</span> (raíces simples <span class=\"tex\">\\pm2i,\\pm9i</span>) y <span class=\"tex\">Q=(x^2+81)(x^2-4)</span> (raíces <span class=\"tex\">\\pm9i,\\pm2</span>).</p><p>(A) es falsa: <span class=\"tex\">x^2+4</span> divide a <span class=\"tex\">P</span> pero no a <span class=\"tex\">Q</span>. (B) y (C) son falsas: <span class=\"tex\">-2i</span> es raíz simple de <span class=\"tex\">P</span>, no doble, y no es raíz de <span class=\"tex\">Q</span>. (D) es verdadera: <span class=\"tex\">\\pm9i</span> son raíces de ambos, así que <span class=\"tex\">(x-9i)</span> divide a los dos. La correcta es la (D).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 4 · ej. 3</span>Considerá los polinomios <span class=\"tex\">A(x)=20x^3+5x^2-8x-2</span> y <span class=\"tex\">B(x)=25x^4-20x^2+4</span>. Elegí la opción que muestra un polinomio que es divisor de ambos. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">x-\\frac{1}{4}</span>",
   "<span class=\"tex\">5x^2-2</span>",
   "<span class=\"tex\">x+\\frac{1}{4}</span>",
   "<span class=\"tex\">5x^2+2</span>"
  ],
  "c": 1,
  "ex": "<p>Factorizo: <span class=\"tex\">A=20x^3+5x^2-8x-2=5x^2(4x+1)-2(4x+1)=(5x^2-2)(4x+1)</span>. Y <span class=\"tex\">B=25x^4-20x^2+4=(5x^2-2)^2</span> (es un cuadrado perfecto con <span class=\"tex\">t=5x^2</span>).</p><p>El factor que aparece en los dos es <span class=\"tex\">5x^2-2</span>. La correcta es la (B).</p><p>(A) <span class=\"tex\">x-\\frac14</span> y (C) <span class=\"tex\">x+\\frac14</span>: la raíz de <span class=\"tex\">A</span> es <span class=\"tex\">-\\frac14</span>, pero <span class=\"tex\">B(\\pm\\frac14)=\\frac{25}{256}-\\frac{20}{16}+4\\neq0</span>, así que no dividen a <span class=\"tex\">B</span>. (D) <span class=\"tex\">5x^2+2</span> no divide a ninguno.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2025 · tema 3 · ej. 3</span>Considerá los polinomios <span class=\"tex\">P(x)=12x^3+4x^2-9x-3</span> y <span class=\"tex\">Q(x)=16x^4-24x^2+9</span>. Elegí la opción que muestra un polinomio que es divisor de ambos. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">x+\\frac{1}{3}</span>",
   "<span class=\"tex\">4x^2+3</span>",
   "<span class=\"tex\">x-\\frac{1}{3}</span>",
   "<span class=\"tex\">4x^2-3</span>"
  ],
  "c": 3,
  "ex": "<p>Factorizo: <span class=\"tex\">P=12x^3+4x^2-9x-3=4x^2(3x+1)-3(3x+1)=(4x^2-3)(3x+1)</span>. Y <span class=\"tex\">Q=16x^4-24x^2+9=(4x^2-3)^2</span>.</p><p>El factor común es <span class=\"tex\">4x^2-3</span>. La correcta es la (D).</p><p>(A) <span class=\"tex\">x+\\frac13</span> divide a <span class=\"tex\">P</span> (su raíz es <span class=\"tex\">-\\frac13</span>) pero <span class=\"tex\">Q(-\\frac13)\\neq0</span>. (C) <span class=\"tex\">x-\\frac13</span> no divide a ninguno. (B) <span class=\"tex\">4x^2+3</span> no divide a ninguno.</p>"
 }
]);

registerExercises('algebra-segundo-parcial', '10', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 1</span><span class=\"tex\">(b;a;a;-b)</span> es la solución del sistema <span class=\"tex\">\\begin{cases} -x_1+x_2+x_3+x_4=2 \\\\ 5x_1+2x_4=3 \\\\ -2x_1-4x_2+2x_3=-6 \\\\ 3x_1-x_2+3x_3+x_4=6 \\end{cases}</span> siendo <span class=\"tex\">a,b\\in\\mathbb{Z}</span>. Elegí la única opción que muestra los valores de <span class=\"tex\">a</span> y de <span class=\"tex\">b</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">a=2</span> y <span class=\"tex\">b=1</span>",
   "<span class=\"tex\">a=b=0</span>",
   "<span class=\"tex\">a=2</span> y <span class=\"tex\">b=2</span>",
   "<span class=\"tex\">a=2</span> y <span class=\"tex\">b=-1</span>"
  ],
  "c": 0,
  "ex": "<p>Tema de sistemas (sección 2). Si <span class=\"tex\">(b;a;a;-b)</span> es solución, reemplazo en las ecuaciones: la 2ª es <span class=\"tex\">5b+2(-b)=3</span>, o sea <span class=\"tex\">3b=3</span> y <span class=\"tex\">b=1</span>. La 1ª es <span class=\"tex\">-b+a+a-b=2</span>, o sea <span class=\"tex\">2a-2b=2</span> y <span class=\"tex\">a=2</span>.</p><p>Control en las otras dos: <span class=\"tex\">-2(1)-4(2)+2(2)=-6</span> y <span class=\"tex\">3(1)-2+3(2)-1=6</span>. La correcta es la (A).</p><p>(B), (C) y (D) fallan en la 2ª ecuación, que obliga a <span class=\"tex\">b=1</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 2</span><span class=\"tex\">D</span> es la matriz que se obtiene como <span class=\"tex\">D=B\\cdot C^{-1}+3\\cdot A^t</span> siendo <span class=\"tex\">A,B,C</span> las matrices: <span class=\"tex\">A=\\begin{pmatrix} 1 &amp; -1 \\\\ 0 &amp; 3 \\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix} -1 &amp; 4 \\\\ 2 &amp; 0 \\end{pmatrix}</span>, <span class=\"tex\">C=\\begin{pmatrix} 2 &amp; 1 \\\\ 3 &amp; 2 \\end{pmatrix}</span>. Elegí la única opción que muestra los coeficientes de la matriz <span class=\"tex\">D</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">D=\\begin{pmatrix} 3 &amp; 0 \\\\ -3 &amp; 9 \\end{pmatrix}</span>",
   "<span class=\"tex\">D=\\begin{pmatrix} -14 &amp; 9 \\\\ 4 &amp; -2 \\end{pmatrix}</span>",
   "<span class=\"tex\">D=\\begin{pmatrix} -11 &amp; 9 \\\\ 1 &amp; 7 \\end{pmatrix}</span>",
   "<span class=\"tex\">D=\\begin{pmatrix} 5 &amp; 2 \\\\ -4 &amp; -2 \\end{pmatrix}</span>"
  ],
  "c": 2,
  "ex": "<p>Tema de matrices (sección 3). <span class=\"tex\">C^{-1}=\\frac{1}{4-3}\\begin{pmatrix}2&amp;-1\\\\-3&amp;2\\end{pmatrix}</span>. Entonces <span class=\"tex\">BC^{-1}=\\begin{pmatrix}-1&amp;4\\\\2&amp;0\\end{pmatrix}\\begin{pmatrix}2&amp;-1\\\\-3&amp;2\\end{pmatrix}=\\begin{pmatrix}-14&amp;9\\\\4&amp;-2\\end{pmatrix}</span> y <span class=\"tex\">3A^t=\\begin{pmatrix}3&amp;0\\\\-3&amp;9\\end{pmatrix}</span>.</p><p>Sumo: <span class=\"tex\">D=\\begin{pmatrix}-11&amp;9\\\\1&amp;7\\end{pmatrix}</span>, la (C). (A) es sólo <span class=\"tex\">3A^t</span>, (B) es sólo <span class=\"tex\">BC^{-1}</span> y (D) no coincide en ninguna entrada con la suma.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 3</span>Dada la transformación lineal <span class=\"tex\">T(x;y;z)=(x-z;\\,x+2y-4z;\\,2x-y)</span>, elegí la opción que muestra la matriz asociada la transformación <span class=\"tex\">T^{-1}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; -1 \\\\ 1 &amp; 2 &amp; -4 \\\\ 2 &amp; -1 &amp; 0 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} -2/15 &amp; 2/15 &amp; 1/5 \\\\ 1/5 &amp; 1/5 &amp; -1/5 \\\\ 2/15 &amp; 2/5 &amp; 1/5 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 2/15 &amp; 1/15 &amp; 2/5 \\\\ 3/5 &amp; -1/5 &amp; -1/5 \\\\ 4/5 &amp; 2/15 &amp; -1/5 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} -4 &amp; 1 &amp; 2 \\\\ -8 &amp; 2 &amp; 3 \\\\ -5 &amp; 1 &amp; 2 \\end{pmatrix}</span>"
  ],
  "c": 3,
  "ex": "<p>Tema de transformaciones lineales (sección 5). La matriz de <span class=\"tex\">T</span> es <span class=\"tex\">M=\\begin{pmatrix}1&amp;0&amp;-1\\\\1&amp;2&amp;-4\\\\2&amp;-1&amp;0\\end{pmatrix}</span> y <span class=\"tex\">\\det M=1\\cdot(0-4)+(-1)(-1-4)=1</span>. Como <span class=\"tex\">\\det M=1</span> y las entradas son enteras, la inversa también tiene entradas enteras.</p><p>Eso descarta (B) y (C) (tienen fracciones). (A) es <span class=\"tex\">M</span>, no su inversa. (D) es la inversa: <span class=\"tex\">M\\cdot\\begin{pmatrix}-4&amp;1&amp;2\\\\-8&amp;2&amp;3\\\\-5&amp;1&amp;2\\end{pmatrix}=I</span> (por ejemplo, fila 1 por columna 1: <span class=\"tex\">-4+0+5=1</span>). La correcta es la (D).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 4</span>Considerá la transformación lineal <span class=\"tex\">T_1:\\mathbb{R}^3\\to\\mathbb{R}^3</span>, una simetría respecto al plano <span class=\"tex\">xy</span>. <span class=\"tex\">T_2</span> es una rotación de <span class=\"tex\">\\mathbb{R}^3</span> de ángulo <span class=\"tex\">\\frac{\\pi}{3}</span> en sentido contrario a las agujas del reloj respecto del eje <span class=\"tex\">x</span>. Indica cuál es la expresión matricial de la transformación lineal <span class=\"tex\">T_2\\circ T_1</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; 1/2 &amp; \\sqrt{3}/2 \\\\ 0 &amp; \\sqrt{3}/2 &amp; -1/2 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; -\\sqrt{2}/2 &amp; -\\sqrt{2}/2 \\\\ 0 &amp; -\\sqrt{2}/2 &amp; \\sqrt{2}/2 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; 1/2 &amp; -\\sqrt{3}/2 \\\\ 0 &amp; \\sqrt{3}/2 &amp; 1/2 \\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix} 1 &amp; 0 &amp; 0 \\\\ 0 &amp; 1 &amp; 0 \\\\ 0 &amp; 0 &amp; -1 \\end{pmatrix}</span>"
  ],
  "c": 0,
  "ex": "<p>Tema de transformaciones lineales (sección 5). <span class=\"tex\">T_1(x;y;z)=(x;y;-z)</span> y <span class=\"tex\">T_2</span> es la rotación de <span class=\"tex\">\\frac{\\pi}{3}</span> alrededor de <span class=\"tex\">x</span>. La matriz de <span class=\"tex\">T_2\\circ T_1</span> es <span class=\"tex\">[T_2][T_1]</span>, con <span class=\"tex\">T_1</span> aplicada primero.</p><p><span class=\"tex\">[T_2][T_1]=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;\\frac12&amp;-\\frac{\\sqrt3}{2}\\\\0&amp;\\frac{\\sqrt3}{2}&amp;\\frac12\\end{pmatrix}\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;1&amp;0\\\\0&amp;0&amp;-1\\end{pmatrix}=\\begin{pmatrix}1&amp;0&amp;0\\\\0&amp;\\frac12&amp;\\frac{\\sqrt3}{2}\\\\0&amp;\\frac{\\sqrt3}{2}&amp;-\\frac12\\end{pmatrix}</span> (se cambia el signo de la 3ª columna). La correcta es la (A).</p><p>(B) usa <span class=\"tex\">\\frac{\\sqrt2}{2}</span>, que corresponde a <span class=\"tex\">\\frac{\\pi}{4}</span>. (C) es sólo la rotación (falta la simetría). (D) es sólo la simetría.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 5</span>El número complejo <span class=\"tex\">z</span> cumple la ecuación <span class=\"tex\">\\frac{i\\cdot z\\cdot(3+i)}{-1+i}=\\frac{Re(2-3i)}{1+i}</span>. El número complejo <span class=\"tex\">w</span> tiene módulo <span class=\"tex\">1</span> y argumento <span class=\"tex\">\\frac{7\\pi}{4}</span>. Indicá la única opción que muestra una afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">Re(z)&lt;Im(w)</span>",
   "<span class=\"tex\">Im(z)&gt;Im(w)</span>",
   "<span class=\"tex\">Im(z)&gt;Re(w)</span>",
   "<span class=\"tex\">Re(z)&gt;Re(w)</span>"
  ],
  "c": 1,
  "ex": "<p>Tema de complejos (sección 6, ecuaciones en forma binómica). <span class=\"tex\">\\operatorname{Re}(2-3i)=2</span>, <span class=\"tex\">\\frac{2}{1+i}=1-i</span> y despejando, <span class=\"tex\">z=\\frac{2i}{-1+3i}=\\frac35-\\frac15i</span>. Además <span class=\"tex\">w=\\cos\\frac{7\\pi}{4}+i\\operatorname{sen}\\frac{7\\pi}{4}=\\frac{\\sqrt2}{2}-\\frac{\\sqrt2}{2}i</span>.</p><p>(A) <span class=\"tex\">0{,}6&lt;-0{,}71</span>: falsa. (B) <span class=\"tex\">-0{,}2&gt;-0{,}71</span>: verdadera. (C) <span class=\"tex\">-0{,}2&gt;0{,}71</span>: falsa. (D) <span class=\"tex\">0{,}6&gt;0{,}71</span>: falsa. La correcta es la (B).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 6</span>Considerá la ecuación <span class=\"tex\">i\\cdot z^6\\cdot\\overline{z}+64i=0</span>, con <span class=\"tex\">z\\in\\mathbb{C}</span>. Indicá la opción que muestra la cantidad de soluciones de la ecuación dada que cumplen que <span class=\"tex\">\\frac{\\pi}{2}\\le arg(z)\\le 2\\pi</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">1</span>",
   "<span class=\"tex\">6</span>",
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">4</span>"
  ],
  "c": 3,
  "ex": "<p>Tema de complejos (sección 7, ecuaciones con potencias y conjugado). <span class=\"tex\">z^6\\overline z=-64</span> da <span class=\"tex\">r^7=64</span> y <span class=\"tex\">5\\theta=\\pi+2k\\pi</span>, o sea <span class=\"tex\">\\theta=\\frac{\\pi}{5},\\frac{3\\pi}{5},\\pi,\\frac{7\\pi}{5},\\frac{9\\pi}{5}</span>.</p><p>Con <span class=\"tex\">\\frac{\\pi}{2}\\le\\theta\\le2\\pi</span> queda afuera sólo <span class=\"tex\">\\frac{\\pi}{5}</span>: son 4 soluciones. La correcta es la (D). (B) <span class=\"tex\">6</span> es imposible porque hay cinco soluciones en total; (A) y (C) son pocas.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 7</span>Considerá los polinomios <span class=\"tex\">P(x)=x^4+3x^3+2x^2+a</span> y <span class=\"tex\">Q(x)=x^2-2x-12</span>, donde <span class=\"tex\">a\\in\\mathbb{R}</span>. Se sabe que <span class=\"tex\">P(x)</span> es divisible por <span class=\"tex\">(x+5)</span>. Indicá la única opción que muestra el polinomio resto de la división de <span class=\"tex\">P(x)</span> por <span class=\"tex\">Q(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">0</span>",
   "<span class=\"tex\">-6x+456</span>",
   "<span class=\"tex\">-300</span>",
   "<span class=\"tex\">108x-12</span>"
  ],
  "c": 3,
  "ex": "<p>Tema de polinomios (sección 8, resto y divisibilidad). <span class=\"tex\">P(-5)=0</span> da <span class=\"tex\">a=-300</span>. Al dividir <span class=\"tex\">x^4+3x^3+2x^2-300</span> por <span class=\"tex\">x^2-2x-12</span> el cociente es <span class=\"tex\">x^2+5x+24</span> y el resto <span class=\"tex\">108x-12</span>. La correcta es la (D).</p><p>(A) <span class=\"tex\">0</span> diría que <span class=\"tex\">Q</span> divide a <span class=\"tex\">P</span>. (B) y (C) no salen de la división (<span class=\"tex\">-300</span> es sólo el término independiente).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2025 · tema 2 · ej. 8</span>Considerá <span class=\"tex\">P(x)\\in\\mathbb{R}[x]</span> un polinomio de grado mínimo tal que <span class=\"tex\">P(\\sqrt{7})=P(-\\sqrt{7})=0</span>, <span class=\"tex\">-i</span> es raíz doble y <span class=\"tex\">P(-4)=-7803</span>. Elegí la única opción que muestra un polinomio que cumple simultáneamente con todo lo enunciado. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">P(x)=-3x^6+15x^4+39x^2+21</span>",
   "<span class=\"tex\">P(x)=x^4-6x^2-7</span>",
   "<span class=\"tex\">P(x)=-3x^4+18x^2+21</span>",
   "<span class=\"tex\">P(x)=x^6-5x^4-13x^2-7</span>"
  ],
  "c": 0,
  "ex": "<p>Tema de polinomios (sección 9, grado mínimo). Con raíces <span class=\"tex\">\\pm\\sqrt7</span> y <span class=\"tex\">\\pm i</span> dobles, <span class=\"tex\">P=a(x^2-7)(x^2+1)^2</span>, y <span class=\"tex\">P(-4)=2601a=-7803</span> da <span class=\"tex\">a=-3</span>: <span class=\"tex\">P=-3x^6+15x^4+39x^2+21</span>. La correcta es la (A).</p><p>(B) y (C) son de grado 4: <span class=\"tex\">\\pm i</span> quedarían simples. (D) es <span class=\"tex\">a=1</span> y da <span class=\"tex\">P(-4)=2601</span>.</p>"
 }
]);

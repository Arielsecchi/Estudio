registerReveals('algebra', '2', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 10/07/2024 · tema 1 · ej. 1</span>Considerá <span class=\"tex\">\\vec{v_1}</span> y <span class=\"tex\">\\vec{v_2}</span> dos vectores de <span class=\"tex\">\\mathbb{R}^2</span> que cumplen las siguientes condiciones: <span class=\"tex\">\\vec{v_2}</span> se encuentra en el cuarto cuadrante y es ortogonal a <span class=\"tex\">\\vec{v_1}</span>, la norma de <span class=\"tex\">\\vec{v_1}</span> es <span class=\"tex\">3\\sqrt{2}</span> y tiene sus coordenadas positivas, <span class=\"tex\">\\vec{v_2}</span> tiene sus coordenadas tales que <span class=\"tex\">\\|\\vec{v_2}\\|=5</span> y <span class=\"tex\">\\vec{v_2}\\cdot(2;0)=8</span>. Si <span class=\"tex\">\\vec{v_1}=(x_1;x_2)</span>, calculá <span class=\"tex\">2x_1+x_2</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">6\\sqrt{2}</span>",
  "sol": "<p><b>Paso 1: hallar <span class=\"tex\">\\vec{v_2}</span>.</b> Con <span class=\"tex\">\\vec{v_2}=(y_1,y_2)</span>: <span class=\"tex\">\\vec{v_2}\\cdot(2;0)=2y_1=8</span>, entonces <span class=\"tex\">y_1=4</span>. Como <span class=\"tex\">\\|\\vec{v_2}\\|=5</span>: <span class=\"tex\">16+y_2^2=25</span>, <span class=\"tex\">y_2=\\pm3</span>. Está en el cuarto cuadrante (<span class=\"tex\">x&gt;0</span>, <span class=\"tex\">y&lt;0</span>), así que <span class=\"tex\">y_2=-3</span> y <span class=\"tex\">\\vec{v_2}=(4,-3)</span>.</p>\n<p><b>Paso 2: <span class=\"tex\">\\vec{v_1}=(x_1,x_2)</span>.</b> Ortogonal a <span class=\"tex\">\\vec{v_2}</span>: <span class=\"tex\">4x_1-3x_2=0</span>, o sea <span class=\"tex\">x_2=\\frac43x_1</span>. Norma <span class=\"tex\">3\\sqrt2</span>: <span class=\"tex\">x_1^2+x_2^2=18</span>. Reemplazo: <span class=\"tex\">x_1^2+\\frac{16}{9}x_1^2=\\frac{25}{9}x_1^2=18</span>, así que <span class=\"tex\">x_1^2=\\frac{162}{25}</span>. Coordenadas positivas: <span class=\"tex\">x_1=\\frac{9\\sqrt2}{5}</span> y <span class=\"tex\">x_2=\\frac43\\cdot\\frac{9\\sqrt2}{5}=\\frac{12\\sqrt2}{5}</span>.</p>\n<p><b>Paso 3:</b> <span class=\"tex\">2x_1+x_2=\\frac{18\\sqrt2}{5}+\\frac{12\\sqrt2}{5}=\\frac{30\\sqrt2}{5}=6\\sqrt2</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 18/02/2026 · tema 1 · ej. 1</span>Considerá dos vectores <span class=\"tex\">\\vec{v}</span> y <span class=\"tex\">\\vec{w}\\in\\mathbb{R}^3</span> tales que <span class=\"tex\">\\|\\vec{v}\\|=1</span>, el ángulo que forman <span class=\"tex\">\\vec{v}</span> y <span class=\"tex\">\\vec{w}</span> es <span class=\"tex\">\\frac{\\pi}{3}</span>, <span class=\"tex\">\\vec{v}</span> es ortogonal a <span class=\"tex\">(\\vec{w}-4\\vec{v})</span> y <span class=\"tex\">\\vec{w}=(k;k-8;0)</span>. Determiná el valor positivo de <span class=\"tex\">k\\in\\mathbb{R}</span> para que se cumpla todo lo mencionado. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">k=8</span>",
  "sol": "<p><b>Paso 1: usar la ortogonalidad con propiedades, sin coordenadas.</b> <span class=\"tex\">\\vec{v}\\perp(\\vec{w}-4\\vec{v})</span> significa <span class=\"tex\">\\vec{v}\\cdot(\\vec{w}-4\\vec{v})=0</span>. Distribuyendo: <span class=\"tex\">\\vec{v}\\cdot\\vec{w}-4\\,\\vec{v}\\cdot\\vec{v}=0</span>, es decir <span class=\"tex\">\\vec{v}\\cdot\\vec{w}=4\\|\\vec{v}\\|^2=4</span>.</p>\n<p><b>Paso 2: el ángulo.</b> <span class=\"tex\">\\vec{v}\\cdot\\vec{w}=\\|\\vec{v}\\|\\|\\vec{w}\\|\\cos\\frac{\\pi}{3}=\\frac12\\|\\vec{w}\\|</span>. Entonces <span class=\"tex\">\\frac12\\|\\vec{w}\\|=4</span> y <span class=\"tex\">\\|\\vec{w}\\|=8</span>.</p>\n<p><b>Paso 3: las coordenadas.</b> <span class=\"tex\">\\vec{w}=(k,k-8,0)</span> tiene norma <span class=\"tex\">8</span>: <span class=\"tex\">k^2+(k-8)^2=64</span>, o sea <span class=\"tex\">2k^2-16k+64=64</span>, es decir <span class=\"tex\">2k(k-8)=0</span>. Las soluciones son <span class=\"tex\">k=0</span> y <span class=\"tex\">k=8</span>; el valor positivo es <span class=\"tex\">k=8</span>.</p>\n<p>Chequeo: <span class=\"tex\">\\vec{w}=(8,0,0)</span> tiene norma <span class=\"tex\">8</span>.</p>"
 }
]);

registerExercises('algebra', '2', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 17/04/2024 · tema 11 · ej. 6</span>Considerá un vector <span class=\"tex\">\\vec{v}\\in\\mathbb{R}^3</span> de norma <span class=\"tex\">3</span> ortogonal a los vectores <span class=\"tex\">\\vec{u}=(2,0,1)</span> y <span class=\"tex\">\\vec{w}=(4,2,0)</span>. Elegí la única opción que muestra las coordenadas de un vector que cumpla con lo pedido. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(1,2,2)</span>",
   "<span class=\"tex\">(1,2,-2)</span>",
   "<span class=\"tex\">(-1,2,2)</span>",
   "<span class=\"tex\">(-1,-2,2)</span>"
  ],
  "c": 2,
  "ex": "<p>Sea <span class=\"tex\">\\vec{v}=(x,y,z)</span>. Ortogonal a <span class=\"tex\">(2,0,1)</span>: <span class=\"tex\">2x+z=0</span>, o sea <span class=\"tex\">z=-2x</span>. Ortogonal a <span class=\"tex\">(4,2,0)</span>: <span class=\"tex\">4x+2y=0</span>, o sea <span class=\"tex\">y=-2x</span>. Entonces <span class=\"tex\">\\vec{v}=x(1,-2,-2)</span>. Norma <span class=\"tex\">3</span>: <span class=\"tex\">\\|\\vec{v}\\|=|x|\\sqrt{1+4+4}=3|x|=3</span>, así que <span class=\"tex\">x=\\pm1</span> y los vectores son <span class=\"tex\">(1,-2,-2)</span> y <span class=\"tex\">(-1,2,2)</span>.</p>\n<p>Por eso la correcta es <b>(C)</b> <span class=\"tex\">(-1,2,2)</span> (es el caso <span class=\"tex\">x=-1</span>).</p>\n<p>(A) <span class=\"tex\">(1,2,2)</span> no es ortogonal a <span class=\"tex\">(2,0,1)</span>: <span class=\"tex\">2+0+2=4\\neq0</span>. (B) <span class=\"tex\">(1,2,-2)</span> cumple la primera (<span class=\"tex\">2-2=0</span>) pero no la segunda: <span class=\"tex\">4+4+0=8\\neq0</span>. (D) <span class=\"tex\">(-1,-2,2)</span> cumple la primera (<span class=\"tex\">-2+2=0</span>) pero con <span class=\"tex\">(4,2,0)</span> da <span class=\"tex\">-4-4=-8\\neq0</span>. Las tres tienen norma <span class=\"tex\">3</span>: la norma sola no alcanza, hay que chequear las dos ortogonalidades.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 17/04/2024 · tema 11 · ej. 5</span>Considerá en <span class=\"tex\">\\mathbb{R}^3</span> el triángulo cuyos vértices son los extremos de <span class=\"tex\">\\vec{a}=(1,1)</span>, <span class=\"tex\">\\vec{b}=(3,5)</span> y <span class=\"tex\">\\vec{c}=(4,2)</span> y la traslación <span class=\"tex\">\\vec{t}=(-5,7)</span> que se aplica a dichos vectores. Elegí la única opción que muestra el perímetro del triángulo obtenido. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\sqrt{2}+\\sqrt{34}+\\sqrt{20}</span>",
   "<span class=\"tex\">\\sqrt{56}</span>",
   "<span class=\"tex\">\\sqrt{40}</span>",
   "<span class=\"tex\">2\\sqrt{5}+2\\sqrt{10}</span>"
  ],
  "c": 3,
  "ex": "<p>La traslación mueve el triángulo entero sin deformarlo, así que el perímetro es el del triángulo original. Los lados son las distancias entre los vértices <span class=\"tex\">a=(1,1)</span>, <span class=\"tex\">b=(3,5)</span>, <span class=\"tex\">c=(4,2)</span>:</p>\n<p><span class=\"tex\">d(a,b)=\\sqrt{2^2+4^2}=\\sqrt{20}=2\\sqrt5</span>; <span class=\"tex\">d(b,c)=\\sqrt{1^2+3^2}=\\sqrt{10}</span>; <span class=\"tex\">d(c,a)=\\sqrt{3^2+1^2}=\\sqrt{10}</span>.</p>\n<p>Perímetro <span class=\"tex\">=2\\sqrt5+2\\sqrt{10}</span>: es la <b>(D)</b>.</p>\n<p>(A) <span class=\"tex\">\\sqrt2+\\sqrt{34}+\\sqrt{20}</span> es la suma de las normas de <span class=\"tex\">a</span>, <span class=\"tex\">b</span> y <span class=\"tex\">c</span> (distancias al origen), no de los lados. (B) <span class=\"tex\">\\sqrt{56}</span> y (C) <span class=\"tex\">\\sqrt{40}</span> son una sola raíz: la raíz de una suma no es la suma de las raíces (<span class=\"tex\">\\sqrt{20}+\\sqrt{10}+\\sqrt{10}\\approx10{,}8</span>, y <span class=\"tex\">\\sqrt{56}\\approx7{,}5</span>, <span class=\"tex\">\\sqrt{40}\\approx6{,}3</span>).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial 2026 · tema 1 · ej. 1</span>Elegí la opción que muestra la mayor segunda componente del vector <span class=\"tex\">\\vec{w}=(x;y)</span> que cumple que tiene norma 2 y su ángulo con el vector <span class=\"tex\">\\vec{v}=(1;\\sqrt{2})</span> es <span class=\"tex\">\\frac{\\pi}{6}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">-\\frac{2\\sqrt{2}+\\sqrt{3}}{3}</span>",
   "<span class=\"tex\">\\frac{3\\sqrt{2}+\\sqrt{3}}{3}</span>",
   "<span class=\"tex\">\\frac{3\\sqrt{2}-\\sqrt{3}}{3}</span>",
   "<span class=\"tex\">\\frac{6\\sqrt{2}+\\sqrt{3}}{3}</span>"
  ],
  "c": 1,
  "ex": "<p><span class=\"tex\">\\vec{v}=(1,\\sqrt2)</span> tiene <span class=\"tex\">\\|\\vec{v}\\|=\\sqrt3</span>. De <span class=\"tex\">\\vec{v}\\cdot\\vec{w}=\\|\\vec{v}\\|\\|\\vec{w}\\|\\cos\\frac{\\pi}{6}=\\sqrt3\\cdot2\\cdot\\frac{\\sqrt3}{2}=3</span> sale la ecuación lineal <span class=\"tex\">x+\\sqrt2\\,y=3</span>. La norma da <span class=\"tex\">x^2+y^2=4</span>.</p>\n<p>Despejo <span class=\"tex\">x=3-\\sqrt2\\,y</span> y reemplazo: <span class=\"tex\">9-6\\sqrt2\\,y+2y^2+y^2=4</span>, o sea <span class=\"tex\">3y^2-6\\sqrt2\\,y+5=0</span>. Entonces <span class=\"tex\">y=\\dfrac{6\\sqrt2\\pm\\sqrt{72-60}}{6}=\\dfrac{6\\sqrt2\\pm2\\sqrt3}{6}=\\dfrac{3\\sqrt2\\pm\\sqrt3}{3}</span>.</p>\n<p>Piden la mayor segunda componente: <span class=\"tex\">y=\\dfrac{3\\sqrt2+\\sqrt3}{3}\\approx1{,}99</span>. Es la <b>(B)</b>.</p>\n<p>(C) <span class=\"tex\">\\frac{3\\sqrt2-\\sqrt3}{3}\\approx0{,}84</span> es la otra solución, la menor. (D) <span class=\"tex\">\\frac{6\\sqrt2+\\sqrt3}{3}\\approx3{,}4</span> es imposible: una segunda componente de un vector de norma <span class=\"tex\">2</span> no puede pasar de <span class=\"tex\">2</span>. (A) es negativa y no coincide con ninguna de las dos soluciones.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 13 · ej. 1</span>El vector <span class=\"tex\">(-1,2,5)</span> es ortogonal al vector <span class=\"tex\">(a,-9,b)</span> y también ortogonal al vector <span class=\"tex\">(1,2,-a)</span>. Indicá cuál es la única opción que muestra los valores de <span class=\"tex\">a</span> y <span class=\"tex\">b</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">a=\\frac{3}{5};\\ b=\\frac{87}{25}</span>",
   "<span class=\"tex\">a=0;\\ b=\\frac{18}{5}</span>",
   "<span class=\"tex\">a=-\\frac{3}{5};\\ b=-\\frac{87}{25}</span>",
   "<span class=\"tex\">a=\\frac{3}{5};\\ b=\\frac{93}{25}</span>"
  ],
  "c": 3,
  "ex": "<p>Dos condiciones de ortogonalidad con <span class=\"tex\">\\vec{u}=(-1,2,5)</span>:</p>\n<p><span class=\"tex\">\\vec{u}\\cdot(1,2,-a)=0</span>: <span class=\"tex\">-1+4-5a=0</span>, entonces <span class=\"tex\">a=\\frac35</span>.</p>\n<p><span class=\"tex\">\\vec{u}\\cdot(a,-9,b)=0</span>: <span class=\"tex\">-a-18+5b=0</span>, entonces <span class=\"tex\">5b=18+\\frac35=\\frac{93}{5}</span> y <span class=\"tex\">b=\\frac{93}{25}</span>.</p>\n<p>La correcta es la <b>(D)</b> <span class=\"tex\">a=\\frac35</span>, <span class=\"tex\">b=\\frac{93}{25}</span>.</p>\n<p>(A) tiene <span class=\"tex\">a=\\frac35</span> pero <span class=\"tex\">b=\\frac{87}{25}</span>: con ese <span class=\"tex\">b</span> la primera ecuación da <span class=\"tex\">-\\frac35-18+\\frac{87}{5}=-\\frac65\\neq0</span>. (B) <span class=\"tex\">a=0</span> no cumple <span class=\"tex\">-1+4-5a=0</span> (da <span class=\"tex\">3</span>). (C) <span class=\"tex\">a=-\\frac35</span> tampoco: <span class=\"tex\">-1+4+3=6\\neq0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 16/07/2025 · tema 1 · ej. 1</span>Dados <span class=\"tex\">\\vec{v}</span> y <span class=\"tex\">\\vec{w}</span> dos vectores de <span class=\"tex\">\\mathbb{R}^3</span> tales que <span class=\"tex\">\\vec{v}=(0;2;4)</span> y <span class=\"tex\">\\vec{w}=(-2;2;0)</span>. Elegí la opción que muestra el valor de <span class=\"tex\">m\\in\\mathbb{Z}</span> para que se cumpla que los vectores <span class=\"tex\">\\vec{z_1}=\\vec{v}-\\vec{w}</span> y <span class=\"tex\">\\vec{z_2}=m\\vec{w}-\\vec{v}</span> sean ortogonales. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\frac{1}{4}</span>",
   "<span class=\"tex\">4</span>",
   "<span class=\"tex\">-4</span>",
   "<span class=\"tex\">16</span>"
  ],
  "c": 2,
  "ex": "<p><span class=\"tex\">\\vec{z_1}=\\vec{v}-\\vec{w}=(0+2,\\,2-2,\\,4-0)=(2,0,4)</span> y <span class=\"tex\">\\vec{z_2}=m\\vec{w}-\\vec{v}=(-2m,\\,2m-2,\\,-4)</span>. Ortogonales: <span class=\"tex\">\\vec{z_1}\\cdot\\vec{z_2}=2(-2m)+0\\cdot(2m-2)+4(-4)=-4m-16=0</span>, así que <span class=\"tex\">m=-4</span>: es la <b>(C)</b>.</p>\n<p>Chequeo con <span class=\"tex\">m=-4</span>: <span class=\"tex\">\\vec{z_2}=(8,-10,-4)</span> y <span class=\"tex\">\\vec{z_1}\\cdot\\vec{z_2}=16+0-16=0</span>.</p>\n<p>(A) <span class=\"tex\">m=\\frac14</span> da <span class=\"tex\">-1-16=-17\\neq0</span>; (B) <span class=\"tex\">m=4</span> da <span class=\"tex\">-16-16=-32\\neq0</span>; (D) <span class=\"tex\">m=16</span> da <span class=\"tex\">-64-16=-80\\neq0</span>. Ojo con (B): es el valor con el signo cambiado, error típico al despejar <span class=\"tex\">-4m=16</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 9 · ej. 1</span>Considerá los vectores <span class=\"tex\">\\vec{a}=(k,-k,k)</span> y <span class=\"tex\">\\vec{b}=(0,0,-k)</span> con <span class=\"tex\">k\\in\\mathbb{R}</span> y <span class=\"tex\">\\alpha</span> es el ángulo determinado por dichos vectores. Elegí la única opción que muestra el valor de <span class=\"tex\">\\cos(\\alpha)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">-\\frac{1}{\\sqrt{3}}</span>",
   "<span class=\"tex\">\\frac{1}{3}</span>",
   "<span class=\"tex\">\\frac{1}{\\sqrt{3}}</span>",
   "<span class=\"tex\">-\\frac{1}{3}</span>"
  ],
  "c": 0,
  "ex": "<p><span class=\"tex\">\\vec{a}\\cdot\\vec{b}=k\\cdot0+(-k)\\cdot0+k\\cdot(-k)=-k^2</span>. Las normas son <span class=\"tex\">\\|\\vec{a}\\|=\\sqrt{3k^2}=\\sqrt3\\,|k|</span> y <span class=\"tex\">\\|\\vec{b}\\|=|k|</span>. Entonces <span class=\"tex\">\\cos\\alpha=\\dfrac{-k^2}{\\sqrt3\\,|k|\\cdot|k|}=-\\dfrac{1}{\\sqrt3}</span> (para <span class=\"tex\">k\\ne0</span>). Es la <b>(A)</b>.</p>\n<p>(C) <span class=\"tex\">\\frac{1}{\\sqrt3}</span> tiene el signo cambiado: <span class=\"tex\">\\vec{a}</span> tiene tercera coordenada <span class=\"tex\">k</span> y <span class=\"tex\">\\vec{b}</span> tiene <span class=\"tex\">-k</span>, así que forman un ángulo obtuso y el coseno es negativo. (B) <span class=\"tex\">\\frac13</span> y (D) <span class=\"tex\">-\\frac13</span> salen de olvidarse de la raíz: <span class=\"tex\">\\|\\vec{a}\\|</span> es <span class=\"tex\">\\sqrt3|k|</span>, no <span class=\"tex\">3|k|</span>.</p>"
 }
]);

registerReveals('algebra', '3', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 19/02/2025 · tema 1 · ej. 1</span>Considerá <span class=\"tex\">A</span> y <span class=\"tex\">B</span> dos puntos de <span class=\"tex\">\\mathbb{R}^3</span>: <span class=\"tex\">A=(1;1;3)</span> y <span class=\"tex\">B</span>, cuya primera componente es negativa, pertenece al plano <span class=\"tex\">z=1</span>. Además, se verifica que <span class=\"tex\">d(A,B)=4</span> y el vector <span class=\"tex\">\\vec{AB}</span> es perpendicular al vector <span class=\"tex\">\\vec{v}=(1;1;1)</span>. Calculá de manera exacta las coordenadas del punto <span class=\"tex\">B</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">B=(2-\\sqrt{5};2+\\sqrt{5};1)</span>",
  "sol": "<p><b>Paso 1: las dos condiciones sobre <span class=\"tex\">B</span>.</b> Pertenece al plano <span class=\"tex\">z=1</span>, así que <span class=\"tex\">B=(x,y,1)</span>. Entonces <span class=\"tex\">\\overrightarrow{AB}=(x-1,\\ y-1,\\ -2)</span>.</p>\n<p><b>Paso 2: ortogonalidad.</b> <span class=\"tex\">\\overrightarrow{AB}\\cdot(1,1,1)=0</span> da <span class=\"tex\">(x-1)+(y-1)-2=0</span>, o sea <span class=\"tex\">x+y=4</span>.</p>\n<p><b>Paso 3: distancia.</b> <span class=\"tex\">d(A,B)=4</span> da <span class=\"tex\">(x-1)^2+(y-1)^2+4=16</span>, o sea <span class=\"tex\">(x-1)^2+(y-1)^2=12</span>.</p>\n<p><b>Paso 4: resolver.</b> Con <span class=\"tex\">x=4-y</span>: <span class=\"tex\">(3-y)^2+(y-1)^2=12</span>, es decir <span class=\"tex\">9-6y+y^2+y^2-2y+1=12</span>, <span class=\"tex\">2y^2-8y-2=0</span>, <span class=\"tex\">y^2-4y-1=0</span>. Entonces <span class=\"tex\">y=\\frac{4\\pm\\sqrt{16+4}}{2}=2\\pm\\sqrt5</span> y <span class=\"tex\">x=4-y=2\\mp\\sqrt5</span>.</p>\n<p><b>Paso 5: elegir.</b> La primera componente debe ser negativa: <span class=\"tex\">2-\\sqrt5\\approx-0{,}24&lt;0</span> sirve y <span class=\"tex\">2+\\sqrt5&gt;0</span> no. Entonces <span class=\"tex\">B=(2-\\sqrt5,\\ 2+\\sqrt5,\\ 1)</span>.</p>\n<p>Chequeo: <span class=\"tex\">x+y=4</span> ✓ y <span class=\"tex\">(1-\\sqrt5)^2+(1+\\sqrt5)^2=2+10=12</span> ✓.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 16/07/2025 · tema 1 · ej. 2</span>Calculá de manera exacta la amplitud del ángulo que forman los planos de ecuación: <span class=\"tex\">\\pi_1: 4x+4y+2z=7</span> y <span class=\"tex\">\\pi_2: -2x-2z+1=0</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">\\frac{\\pi}{4}</span>",
  "sol": "<p><b>Idea:</b> el ángulo entre dos planos se calcula con el ángulo entre sus normales, y se toma el agudo.</p>\n<p><span class=\"tex\">\\pi_1:\\ 4x+4y+2z=7</span> tiene <span class=\"tex\">\\vec{n}_1=(4,4,2)</span>, <span class=\"tex\">\\|\\vec{n}_1\\|=\\sqrt{16+16+4}=6</span>. <span class=\"tex\">\\pi_2:\\ -2x-2z+1=0</span> tiene <span class=\"tex\">\\vec{n}_2=(-2,0,-2)</span>, <span class=\"tex\">\\|\\vec{n}_2\\|=\\sqrt8=2\\sqrt2</span>.</p>\n<p><span class=\"tex\">\\vec{n}_1\\cdot\\vec{n}_2=-8+0-4=-12</span>. Entonces <span class=\"tex\">\\cos\\varphi=\\dfrac{-12}{6\\cdot2\\sqrt2}=-\\dfrac{1}{\\sqrt2}</span> y el ángulo entre normales es <span class=\"tex\">\\varphi=\\frac{3\\pi}{4}</span> (obtuso).</p>\n<p>El ángulo entre los planos es el agudo, el suplemento: <span class=\"tex\">\\pi-\\frac{3\\pi}{4}=\\frac{\\pi}{4}</span>. Con módulo es directo: <span class=\"tex\">\\cos\\theta=\\frac{|-12|}{12\\sqrt2}=\\frac{1}{\\sqrt2}</span>, <span class=\"tex\">\\theta=\\frac{\\pi}{4}</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 21/02/2024 · tema 2 · ej. 2</span>Si <span class=\"tex\">M</span> es el punto simétrico de <span class=\"tex\">B=(1;2;3)</span> respecto del plano <span class=\"tex\">\\pi: x-3y-2z+25=0</span>, calculá la segunda coordenada del punto <span class=\"tex\">M</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">8</span>",
  "sol": "<p><b>Paso 1: recta perpendicular al plano por <span class=\"tex\">B</span>.</b> <span class=\"tex\">\\pi:\\ x-3y-2z+25=0</span> tiene <span class=\"tex\">\\vec{n}=(1,-3,-2)</span>. La recta es <span class=\"tex\">X=(1+t,\\ 2-3t,\\ 3-2t)</span>.</p>\n<p><b>Paso 2: pie de la perpendicular.</b> Reemplazo en el plano: <span class=\"tex\">(1+t)-3(2-3t)-2(3-2t)+25=1+t-6+9t-6+4t+25=14+14t=0</span>, entonces <span class=\"tex\">t=-1</span> y el pie es <span class=\"tex\">Q=(0,5,5)</span>.</p>\n<p><b>Paso 3: simétrico.</b> <span class=\"tex\">Q</span> es el punto medio de <span class=\"tex\">B</span> y <span class=\"tex\">M</span>, así que <span class=\"tex\">M=2Q-B=(0-1,\\ 10-2,\\ 10-3)=(-1,8,7)</span>.</p>\n<p>La segunda coordenada de <span class=\"tex\">M</span> es <span class=\"tex\">8</span>. Chequeo: <span class=\"tex\">Q</span> está en el plano, <span class=\"tex\">0-15-10+25=0</span> ✓.</p>"
 }
]);

registerExercises('algebra', '3', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 17/04/2024 · tema 11 · ej. 8</span>Considerá las siguientes rectas: <span class=\"tex\">L_1=\\{(x,y,z)\\in\\mathbb{R}^3 : x+2z=0,\\ y=0\\}</span> y <span class=\"tex\">L_2=\\{X\\in\\mathbb{R}^3 : X=r(-6,0,-2)+(1,1,-3),\\ r\\in\\mathbb{R}\\}</span>. Elegí la opción que contiene una afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">L_1</span> es paralela a <span class=\"tex\">L_2</span>.",
   "<span class=\"tex\">L_2</span> es perpendicular a <span class=\"tex\">L_1</span>.",
   "<span class=\"tex\">L_1</span> y <span class=\"tex\">L_2</span> son alabeadas.",
   "<span class=\"tex\">L_1</span> y <span class=\"tex\">L_2</span> son coincidentes."
  ],
  "c": 2,
  "ex": "<p>Directores: <span class=\"tex\">L_1</span> (con <span class=\"tex\">x+2z=0</span>, <span class=\"tex\">y=0</span>) tiene <span class=\"tex\">\\vec{d}_1=(-2,0,1)</span>, y <span class=\"tex\">L_2</span> tiene <span class=\"tex\">\\vec{d}_2=(-6,0,-2)</span>. No son múltiplos (<span class=\"tex\">-2/-6=\\frac13</span> pero <span class=\"tex\">1/-2=-\\frac12</span>), así que no son paralelas ni coincidentes. Su producto escalar es <span class=\"tex\">12+0-2=10\\neq0</span>, así que tampoco son perpendiculares.</p>\n<p>Falta ver si se cortan. Todos los puntos de <span class=\"tex\">L_1</span> cumplen <span class=\"tex\">y=0</span>, mientras que <span class=\"tex\">L_2</span> tiene <span class=\"tex\">y=1</span> constante. Nunca coinciden, entonces no se cortan y no son paralelas: son <b>alabeadas</b>, la <b>(C)</b>.</p>\n<p>(A) falla porque los directores no son múltiplos. (B) falla porque <span class=\"tex\">\\vec{d}_1\\cdot\\vec{d}_2=10\\neq0</span>. (D) falla porque coincidentes exigiría paralelas.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 1 · ej. 3</span>Elegí la opción que indica el valor que corresponde a la distancia del punto <span class=\"tex\">A=(-1,2,3)</span> al plano de ecuación <span class=\"tex\">\\Pi=\\{X\\in\\mathbb{R}^3 : 2x+y-z+1=0\\}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\frac{\\sqrt{6}}{3}</span>",
   "<span class=\"tex\">\\sqrt{6}</span>",
   "<span class=\"tex\">\\frac{6}{\\sqrt{3}}</span>",
   "<span class=\"tex\">0</span>"
  ],
  "c": 0,
  "ex": "<p>Plano <span class=\"tex\">2x+y-z+1=0</span>, o sea <span class=\"tex\">2x+y-z=-1</span>, con <span class=\"tex\">\\vec{n}=(2,1,-1)</span> y <span class=\"tex\">\\|\\vec{n}\\|=\\sqrt6</span>. Para <span class=\"tex\">A=(-1,2,3)</span>: <span class=\"tex\">2(-1)+2-3+1=-2</span>. Entonces <span class=\"tex\">d=\\dfrac{|-2|}{\\sqrt6}=\\dfrac{2}{\\sqrt6}=\\dfrac{2\\sqrt6}{6}=\\dfrac{\\sqrt6}{3}</span>. Es la <b>(A)</b>.</p>\n<p>(B) <span class=\"tex\">\\sqrt6</span> es el valor de <span class=\"tex\">\\|\\vec n\\|</span>: es el denominador, no la distancia. (C) <span class=\"tex\">\\frac{6}{\\sqrt3}\\approx3{,}46</span> es mucho mayor que la distancia real (<span class=\"tex\">\\approx0{,}82</span>) y no sale de reemplazar bien en la fórmula. (D) <span class=\"tex\">0</span> diría que <span class=\"tex\">A</span> está en el plano, pero al reemplazar da <span class=\"tex\">-2\\neq0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 5 · ej. 4</span>Elegí la opción que muestra las coordenadas del punto simétrico a <span class=\"tex\">A=(7,-10,-1)</span> respecto del plano de ecuación <span class=\"tex\">2x-3y+z=1</span> <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(2,-3,1)</span>",
   "<span class=\"tex\">(5,-8,7)</span>",
   "<span class=\"tex\">(1,-1,-4)</span>",
   "<span class=\"tex\">(-5,8,-7)</span>"
  ],
  "c": 3,
  "ex": "<p>Plano <span class=\"tex\">2x-3y+z=1</span>, <span class=\"tex\">\\vec{n}=(2,-3,1)</span>, <span class=\"tex\">\\|\\vec n\\|^2=14</span>. Recta perpendicular por <span class=\"tex\">A=(7,-10,-1)</span>: <span class=\"tex\">X=(7+2t,\\ -10-3t,\\ -1+t)</span>. En el plano: <span class=\"tex\">2(7+2t)-3(-10-3t)+(-1+t)=14+4t+30+9t-1+t=43+14t=1</span>, entonces <span class=\"tex\">t=-3</span>.</p>\n<p>El pie es <span class=\"tex\">B=(1,-1,-4)</span> y el simétrico es <span class=\"tex\">A'=2B-A=(2-7,\\ -2+10,\\ -8+1)=(-5,8,-7)</span>: la <b>(D)</b>. Chequeo: el punto medio de <span class=\"tex\">A</span> y <span class=\"tex\">A'</span> es <span class=\"tex\">(1,-1,-4)</span> y está en el plano (<span class=\"tex\">2+3-4=1</span>).</p>\n<p>(A) <span class=\"tex\">(2,-3,1)</span> es el vector normal. (B) <span class=\"tex\">(5,-8,7)</span> es el simétrico con todos los signos cambiados. (C) <span class=\"tex\">(1,-1,-4)</span> es el pie de la perpendicular: es la proyección, no el simétrico.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial 2026 · tema 13 · ej. 3</span>Elegí la opción que muestra el simétrico del punto <span class=\"tex\">P=(11;-7;5)</span> respecto a la recta <span class=\"tex\">L=\\{X\\in\\mathbb{R}^3 : X=(0;2;9)+\\lambda(1;-1;2),\\ \\lambda\\in\\mathbb{R}\\}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(0;2;9)</span>",
   "<span class=\"tex\">(2;0;13)</span>",
   "<span class=\"tex\">(1;-1;2)</span>",
   "<span class=\"tex\">(-7;7;21)</span>"
  ],
  "c": 3,
  "ex": "<p><span class=\"tex\">L</span> pasa por <span class=\"tex\">P_0=(0,2,9)</span> con <span class=\"tex\">\\vec{d}=(1,-1,2)</span>, <span class=\"tex\">\\|\\vec d\\|^2=6</span>. El pie de la perpendicular desde <span class=\"tex\">P=(11,-7,5)</span> es <span class=\"tex\">R=P_0+\\lambda\\vec{d}</span> con <span class=\"tex\">(P-R)\\cdot\\vec{d}=0</span>, es decir <span class=\"tex\">(P-P_0)\\cdot\\vec{d}=\\lambda\\|\\vec d\\|^2</span>. Como <span class=\"tex\">P-P_0=(11,-9,-4)</span>: <span class=\"tex\">(11,-9,-4)\\cdot(1,-1,2)=11+9-8=12</span>, así que <span class=\"tex\">\\lambda=\\frac{12}{6}=2</span> y <span class=\"tex\">R=(2,0,13)</span>.</p>\n<p>El simétrico es <span class=\"tex\">P'=2R-P=(4-11,\\ 0+7,\\ 26-5)=(-7,7,21)</span>: la <b>(D)</b>.</p>\n<p>(A) <span class=\"tex\">(0,2,9)</span> es el punto base de la recta. (B) <span class=\"tex\">(2,0,13)</span> es el pie <span class=\"tex\">R</span>, la proyección: falta duplicar. (C) <span class=\"tex\">(1,-1,2)</span> es el vector director.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 1 · ej. 4</span>Considerá la recta de ecuación <span class=\"tex\">(x;y;z)=\\alpha\\cdot(3,6,9)+(4,2,-1)</span> y el plano de ecuación <span class=\"tex\">-x+y-z=1</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "La recta está contenida en el plano.",
   "La recta y el plano son paralelos.",
   "La recta y el plano son ortogonales.",
   "La recta y el plano se cortan en un único punto."
  ],
  "c": 3,
  "ex": "<p>Un punto de la recta es <span class=\"tex\">(4+3\\alpha,\\ 2+6\\alpha,\\ -1+9\\alpha)</span>. En <span class=\"tex\">-x+y-z=1</span>: <span class=\"tex\">-(4+3\\alpha)+(2+6\\alpha)-(-1+9\\alpha)=-1-6\\alpha=1</span>, entonces <span class=\"tex\">\\alpha=-\\frac13</span> y el punto es <span class=\"tex\">(3,0,-4)</span>. Hay exactamente un punto de intersección: es la <b>(D)</b>.</p>\n<p>(A) y (B) fallan: contenida o paralela exigiría que <span class=\"tex\">\\vec{d}\\cdot\\vec{n}=0</span>, pero <span class=\"tex\">(3,6,9)\\cdot(-1,1,-1)=-3+6-9=-6\\neq0</span>. (C) falla: la recta sería perpendicular al plano sólo si <span class=\"tex\">\\vec{d}=(3,6,9)</span> fuera múltiplo de <span class=\"tex\">\\vec{n}=(-1,1,-1)</span>, y no lo es.</p>"
 }
]);

registerReveals('algebra', '4', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 10/07/2024 · tema 1 · ej. 3</span>Indicá el valor de <span class=\"tex\">m\\in\\mathbb{R}</span> para el cual el conjunto <span class=\"tex\">\\{(4,1,3);(7,m,8);(-2,6,4)\\}</span> resulta linealmente dependiente. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">5</span>",
  "sol": "<p><b>Idea:</b> tres vectores de <span class=\"tex\">\\mathbb{R}^3</span> son LD si y sólo si el determinante de la matriz que los tiene como filas es cero.</p>\n<p><span class=\"tex\">\\begin{vmatrix}4&amp;1&amp;3\\\\7&amp;m&amp;8\\\\-2&amp;6&amp;4\\end{vmatrix}</span>. Desarrollo por la primera fila:</p>\n<p><span class=\"tex\">=4\\,(4m-48)-1\\,(28+16)+3\\,(42+2m)=16m-192-44+126+6m=22m-110</span>.</p>\n<p>(Los menores: <span class=\"tex\">m\\cdot4-8\\cdot6=4m-48</span>; <span class=\"tex\">7\\cdot4-8\\cdot(-2)=28+16=44</span>; <span class=\"tex\">7\\cdot6-m\\cdot(-2)=42+2m</span>.)</p>\n<p><span class=\"tex\">22m-110=0</span> implica <span class=\"tex\">m=5</span>. Chequeo: con <span class=\"tex\">m=5</span>, la segunda fila <span class=\"tex\">(7,5,8)</span> es combinación de las otras: <span class=\"tex\">(7,5,8)=a(4,1,3)+b(-2,6,4)</span> con <span class=\"tex\">a=2</span>, <span class=\"tex\">b=\\frac12</span>: <span class=\"tex\">(8-1,\\ 2+3,\\ 6+2)=(7,5,8)</span> ✓.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 19/02/2025 · tema 1 · ej. 3</span>Considerá el subespacio <span class=\"tex\">S=\\{(x,y,z)\\in\\mathbb{R}^3: ax-4y-a^2z=0\\}</span> donde <span class=\"tex\">a\\in\\mathbb{R}</span> y otro subespacio <span class=\"tex\">T=\\langle (5,0,-1);(1,5,-1)\\rangle</span>. Sabiendo que <span class=\"tex\">T</span> está contenido en <span class=\"tex\">S</span>, indicá cuál el único valor de <span class=\"tex\">a</span> para que se cumpla esta condición. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">-5</span>",
  "sol": "<p><b>Idea:</b> <span class=\"tex\">T\\subseteq S</span> si los generadores de <span class=\"tex\">T</span> cumplen la ecuación de <span class=\"tex\">S:\\ ax-4y-a^2z=0</span>.</p>\n<p>Con <span class=\"tex\">(5,0,-1)</span>: <span class=\"tex\">5a-0-a^2\\cdot(-1)=5a+a^2=0</span>, entonces <span class=\"tex\">a(a+5)=0</span> y <span class=\"tex\">a=0</span> o <span class=\"tex\">a=-5</span>.</p>\n<p>Con <span class=\"tex\">(1,5,-1)</span>: <span class=\"tex\">a-20+a^2=0</span>, o sea <span class=\"tex\">a^2+a-20=0</span>, que da <span class=\"tex\">a=\\frac{-1\\pm9}{2}</span>, es decir <span class=\"tex\">a=4</span> o <span class=\"tex\">a=-5</span>.</p>\n<p>Tiene que valer a la vez para los dos generadores: el único valor común es <span class=\"tex\">a=-5</span>. Chequeo: <span class=\"tex\">S:\\ -5x-4y-25z=0</span>; <span class=\"tex\">(5,0,-1)</span>: <span class=\"tex\">-25+25=0</span> ✓; <span class=\"tex\">(1,5,-1)</span>: <span class=\"tex\">-5-20+25=0</span> ✓.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 18/02/2026 · tema 1 · ej. 3</span>Indicá todos los valores de <span class=\"tex\">k\\in\\mathbb{R}</span> para los cuales el conjunto <span class=\"tex\">\\{(7k;1;0);(13;3;-4);(8;-3;k+4)\\}</span> resulta linealmente independiente. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">\\mathbb{R}\\setminus\\left\\{\\frac{7}{3},-\\frac{12}{7}\\right\\}</span>",
  "sol": "<p><b>Idea:</b> LI en <span class=\"tex\">\\mathbb{R}^3</span> equivale a determinante distinto de cero.</p>\n<p><span class=\"tex\">\\begin{vmatrix}7k&amp;1&amp;0\\\\13&amp;3&amp;-4\\\\8&amp;-3&amp;k+4\\end{vmatrix}</span>. Desarrollo por la primera fila (el tercer elemento es <span class=\"tex\">0</span>):</p>\n<p><span class=\"tex\">=7k\\big(3(k+4)-(-4)(-3)\\big)-1\\big(13(k+4)-(-4)\\cdot8\\big)=7k(3k+12-12)-(13k+52+32)=21k^2-13k-84</span>.</p>\n<p>Se anula cuando <span class=\"tex\">k=\\dfrac{13\\pm\\sqrt{169+7056}}{42}=\\dfrac{13\\pm85}{42}</span>, es decir <span class=\"tex\">k=\\frac{98}{42}=\\frac73</span> o <span class=\"tex\">k=-\\frac{72}{42}=-\\frac{12}{7}</span>.</p>\n<p>Para esos dos valores el conjunto es LD; para cualquier otro es LI. Respuesta: <span class=\"tex\">k\\in\\mathbb{R}\\setminus\\left\\{\\frac73,\\,-\\frac{12}{7}\\right\\}</span>.</p>"
 }
]);

registerExercises('algebra', '4', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 13 · ej. 5</span>Considerá el subespacio <span class=\"tex\">S=\\{(x_1,x_2,x_3,x_4)\\in\\mathbb{R}^4 : x_1+x_4=0\\}</span>. Elegí la única opción correcta. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "El conjunto <span class=\"tex\">\\{(1,0,0,-1);(0,1,0,0);(0,0,1,0)\\}</span> es un sistema de generadores de <span class=\"tex\">S</span>.",
   "El vector <span class=\"tex\">(3,2,1,4)</span> pertenece al subespacio <span class=\"tex\">S</span>.",
   "El conjunto <span class=\"tex\">\\{(1,0,0,-1);(0,1,0,0);(0,0,1,0);(1,1,1,-1)\\}</span> es una base del subespacio <span class=\"tex\">S</span>.",
   "La dimensión de <span class=\"tex\">S</span> es <span class=\"tex\">4</span>."
  ],
  "c": 0,
  "ex": "<p><span class=\"tex\">S=\\{x_1+x_4=0\\}</span> en <span class=\"tex\">\\mathbb{R}^4</span> tiene una ecuación homogénea, así que <span class=\"tex\">\\dim S=4-1=3</span>, y una base es <span class=\"tex\">\\{(1,0,0,-1),(0,1,0,0),(0,0,1,0)\\}</span>.</p>\n<p>(A) es la correcta: un vector genérico de <span class=\"tex\">S</span> es <span class=\"tex\">(x_1,x_2,x_3,-x_1)=x_1(1,0,0,-1)+x_2(0,1,0,0)+x_3(0,0,1,0)</span>, o sea, esos tres vectores lo generan.</p>\n<p>(B) <span class=\"tex\">(3,2,1,4)</span> no pertenece: <span class=\"tex\">3+4=7\\neq0</span>. (C) tiene cuatro vectores en un espacio de dimensión <span class=\"tex\">3</span>: no puede ser base, y de hecho <span class=\"tex\">(1,1,1,-1)</span> es la suma de los otros tres, así que son LD. (D) la dimensión es <span class=\"tex\">3</span>, no <span class=\"tex\">4</span> (dimensión <span class=\"tex\">4</span> sería todo <span class=\"tex\">\\mathbb{R}^4</span>).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 1 · ej. 5</span>Elegí la opción que muestra el valor de <span class=\"tex\">k\\in\\mathbb{Z}_{&gt;0}</span> para que el conjunto <span class=\"tex\">\\{(1,0,-1),(-1,k,0),(0,-2,k+1)\\}</span> no sea una base de <span class=\"tex\">\\mathbb{R}^3</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">-2</span>",
   "<span class=\"tex\">1</span>",
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">-1</span>"
  ],
  "c": 1,
  "ex": "<p>No ser base de <span class=\"tex\">\\mathbb{R}^3</span> equivale a que el determinante sea cero. <span class=\"tex\">\\begin{vmatrix}1&amp;0&amp;-1\\\\-1&amp;k&amp;0\\\\0&amp;-2&amp;k+1\\end{vmatrix}=1\\cdot\\big(k(k+1)-0\\big)-0+(-1)\\cdot\\big((-1)(-2)-k\\cdot0\\big)=k^2+k-2=(k+2)(k-1)</span>. Las raíces son <span class=\"tex\">k=-2</span> y <span class=\"tex\">k=1</span>.</p>\n<p>El enunciado pide <span class=\"tex\">k\\in\\mathbb{Z}_{&gt;0}</span> (entero positivo), así que sirve <span class=\"tex\">k=1</span>: es la <b>(B)</b>.</p>\n<p>(A) <span class=\"tex\">k=-2</span> también anula el determinante, pero es negativo: es la trampa del enunciado. (C) <span class=\"tex\">k=2</span> da <span class=\"tex\">4+2-2=4\\neq0</span> (el conjunto es base). (D) <span class=\"tex\">k=-1</span> da <span class=\"tex\">1-1-2=-2\\neq0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 12/11/2025 · tema 2 · ej. 6</span>El subespacio <span class=\"tex\">S</span> está generado por los vectores <span class=\"tex\">(-4;0;-1)</span> y <span class=\"tex\">(-10;12;3)</span>. Indica cuál de las siguientes opciones describe a <span class=\"tex\">S</span> por ecuaciones. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\{X\\in\\mathbb{R}^3 : -6x_1=11x_2-24x_3\\}</span>",
   "<span class=\"tex\">\\{X\\in\\mathbb{R}^3 : x_1-4x_3=0;\\ x_2=4x_3\\}</span>",
   "<span class=\"tex\">\\{X\\in\\mathbb{R}^3 : 5x_2-10x_3=4x_1\\}</span>",
   "<span class=\"tex\">\\{X\\in\\mathbb{R}^3 : -4x_1-x_3=0;\\ 10x_1=12x_2+3x_3\\}</span>"
  ],
  "c": 0,
  "ex": "<p><span class=\"tex\">S=\\langle(-4,0,-1),(-10,12,3)\\rangle</span> es un plano por el origen en <span class=\"tex\">\\mathbb{R}^3</span>, con una sola ecuación. Su normal es el producto vectorial: <span class=\"tex\">(-4,0,-1)\\times(-10,12,3)=(0\\cdot3-(-1)\\cdot12,\\ (-1)(-10)-(-4)\\cdot3,\\ (-4)\\cdot12-0)=(12,22,-48)</span>. Dividiendo por <span class=\"tex\">2</span>: <span class=\"tex\">(6,11,-24)</span>, o sea <span class=\"tex\">6x_1+11x_2-24x_3=0</span>, que es <span class=\"tex\">-6x_1=11x_2-24x_3</span>. Es la <b>(A)</b>. Chequeo con el primer generador: <span class=\"tex\">-24+0+24=0</span> ✓; con el segundo: <span class=\"tex\">-60+132-72=0</span> ✓.</p>\n<p>(B) y (D) tienen dos ecuaciones: describen una recta (dimensión <span class=\"tex\">1</span>), no un plano. (C) <span class=\"tex\">5x_2-10x_3=4x_1</span> no se cumple con los generadores: con <span class=\"tex\">(-4,0,-1)</span> da <span class=\"tex\">10\\neq-16</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial 2026 · tema 13 · ej. 5</span>Indicá para qué valor de <span class=\"tex\">m\\in\\mathbb{R}</span> se obtiene que el vector <span class=\"tex\">\\vec{w}=(2;-1;3)</span> es combinación lineal de los vectores <span class=\"tex\">\\vec{v_1}=\\left(\\frac{1}{3};-2;0\\right)</span> y <span class=\"tex\">\\vec{v_2}=(m+2;0;1)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">m=\\frac{25}{18}</span>",
   "<span class=\"tex\">m=-\\frac{25}{6}</span>",
   "<span class=\"tex\">m=-\\frac{25}{18}</span>",
   "<span class=\"tex\">m=\\frac{11}{18}</span>"
  ],
  "c": 2,
  "ex": "<p>Planteo <span class=\"tex\">\\vec{w}=\\alpha\\vec{v_1}+\\beta\\vec{v_2}</span>: <span class=\"tex\">(2,-1,3)=\\alpha(\\frac13,-2,0)+\\beta(m+2,0,1)</span>. Las dos últimas coordenadas dan los escalares: <span class=\"tex\">-1=-2\\alpha</span>, entonces <span class=\"tex\">\\alpha=\\frac12</span>; <span class=\"tex\">3=\\beta</span>. La primera coordenada: <span class=\"tex\">2=\\frac12\\cdot\\frac13+3(m+2)=\\frac16+3(m+2)</span>, así que <span class=\"tex\">3(m+2)=\\frac{11}{6}</span>, <span class=\"tex\">m+2=\\frac{11}{18}</span> y <span class=\"tex\">m=\\frac{11}{18}-2=-\\frac{25}{18}</span>. Es la <b>(C)</b>.</p>\n<p>(A) <span class=\"tex\">\\frac{25}{18}</span> es el valor con el signo cambiado. (B) <span class=\"tex\">-\\frac{25}{6}</span> sale de no dividir por <span class=\"tex\">3</span> al despejar: de <span class=\"tex\">3m+6=\\frac{11}{6}</span> queda <span class=\"tex\">3m=-\\frac{25}{6}</span>, y esa opción toma <span class=\"tex\">m=-\\frac{25}{6}</span> sin pasar al <span class=\"tex\">m</span>. (D) <span class=\"tex\">\\frac{11}{18}</span> es el valor de <span class=\"tex\">m+2</span>: falta restar <span class=\"tex\">2</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 17/04/2024 · tema 11 · ej. 1</span>Considerá los subespacios <span class=\"tex\">S=\\{(x_1,x_2,x_3)\\in\\mathbb{R}^3 : 2x_2-x_3=0\\}</span> y <span class=\"tex\">T=\\langle(-1,1,-2);(14,-1,-6)\\rangle</span>. Indicá la opción que muestra las coordenadas de un vector que pertenezca a <span class=\"tex\">S</span> y también pertenezca a <span class=\"tex\">T</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">(1,1,2)</span>",
   "<span class=\"tex\">(14,-1,-6)</span>",
   "<span class=\"tex\">(-15,2,4)</span>",
   "<span class=\"tex\">(25,0,0)</span>"
  ],
  "c": 2,
  "ex": "<p>Un vector de <span class=\"tex\">T</span> es <span class=\"tex\">a(-1,1,-2)+b(14,-1,-6)=(-a+14b,\\ a-b,\\ -2a-6b)</span>. Para que esté en <span class=\"tex\">S:\\ 2x_2-x_3=0</span>: <span class=\"tex\">2(a-b)-(-2a-6b)=4a+4b=0</span>, entonces <span class=\"tex\">a=-b</span>. Esos vectores son <span class=\"tex\">b\\,(15,-2,-4)</span>; con <span class=\"tex\">b=-1</span> (y <span class=\"tex\">a=1</span>) queda <span class=\"tex\">(-15,2,4)</span>. Es la <b>(C)</b>.</p>\n<p>Chequeo: <span class=\"tex\">2\\cdot2-4=0</span> ✓ (está en <span class=\"tex\">S</span>) y <span class=\"tex\">(-15,2,4)=1\\cdot(-1,1,-2)-1\\cdot(14,-1,-6)</span> ✓ (está en <span class=\"tex\">T</span>).</p>\n<p>(A) <span class=\"tex\">(1,1,2)</span> está en <span class=\"tex\">S</span> (<span class=\"tex\">2-2=0</span>) pero no en <span class=\"tex\">T</span>: pide <span class=\"tex\">a-b=1</span> y <span class=\"tex\">-a+14b=1</span>, de donde <span class=\"tex\">b=\\frac{2}{13}</span>, y la tercera coordenada daría <span class=\"tex\">-\\frac{42}{13}\\neq2</span>. (B) <span class=\"tex\">(14,-1,-6)</span> está en <span class=\"tex\">T</span> pero no en <span class=\"tex\">S</span>: <span class=\"tex\">-2+6=4\\neq0</span>. (D) <span class=\"tex\">(25,0,0)</span> está en <span class=\"tex\">S</span> (<span class=\"tex\">0-0=0</span>) pero no en <span class=\"tex\">T</span>: <span class=\"tex\">a=b</span> forzaría <span class=\"tex\">(13a,0,-8a)</span> y la tercera coordenada no puede ser <span class=\"tex\">0</span> con <span class=\"tex\">a\\neq0</span>.</p>"
 }
]);

registerReveals('algebra', '5', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 11/12/2024 · tema 1 · ej. 4</span>Una elipse tiene ecuación <span class=\"tex\">x^2 + ky^2 - 16x = 0</span> con <span class=\"tex\">k \\in \\mathbb{R}-\\{0\\}</span> y uno de sus focos es <span class=\"tex\">F_1 = \\left(8+\\sqrt{\\frac{128}{3}},\\ 0\\right)</span>. Determiná el valor de <span class=\"tex\">k</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">3</span>",
  "sol": "<p><b>Paso 1: forma canónica.</b> <span class=\"tex\">x^2+ky^2-16x=0</span>. Completo en <span class=\"tex\">x</span>: <span class=\"tex\">(x-8)^2-64+ky^2=0</span>, o sea <span class=\"tex\">(x-8)^2+ky^2=64</span>. Divido por <span class=\"tex\">64</span>: <span class=\"tex\">\\dfrac{(x-8)^2}{64}+\\dfrac{y^2}{64/k}=1</span>. El centro es <span class=\"tex\">(8,0)</span>.</p>\n<p><b>Paso 2: dónde está el foco.</b> <span class=\"tex\">F_1=\\left(8+\\sqrt{\\tfrac{128}{3}},\\ 0\\right)</span> está a la misma altura que el centro, así que el eje focal es horizontal, <span class=\"tex\">c=\\sqrt{\\tfrac{128}{3}}</span> y <span class=\"tex\">c^2=\\frac{128}{3}</span>. En una elipse con eje focal horizontal, <span class=\"tex\">a^2</span> es el denominador de <span class=\"tex\">x</span>: <span class=\"tex\">a^2=64</span>.</p>\n<p><b>Paso 3: relación <span class=\"tex\">c^2=a^2-b^2</span>.</b> Con <span class=\"tex\">b^2=\\frac{64}{k}</span>: <span class=\"tex\">\\frac{128}{3}=64-\\frac{64}{k}</span>, entonces <span class=\"tex\">\\frac{64}{k}=64-\\frac{128}{3}=\\frac{64}{3}</span> y <span class=\"tex\">k=3</span>.</p>\n<p>Chequeo: con <span class=\"tex\">k=3</span>, <span class=\"tex\">b^2=\\frac{64}{3}&lt;a^2=64</span> (es coherente que el eje focal sea horizontal) y <span class=\"tex\">c^2=64-\\frac{64}{3}=\\frac{128}{3}</span> ✓.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 16/07/2025 · tema 1 · ej. 4</span>Considerá <span class=\"tex\">V</span> el vértice de la parábola <span class=\"tex\">y^2-6y-8x+41=0</span> y <span class=\"tex\">C</span> el centro de la hipérbola <span class=\"tex\">\\frac{(x+2)^2}{12}-\\frac{(y-5)^2}{14}=1</span>. Determiná el valor exacto del radio de la circunferencia con centro en <span class=\"tex\">C</span> que pasa por <span class=\"tex\">V</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">\\sqrt{40}</span>",
  "sol": "<p><b>Paso 1: el vértice de la parábola.</b> <span class=\"tex\">y^2-6y-8x+41=0</span>. Completo en <span class=\"tex\">y</span>: <span class=\"tex\">(y-3)^2-9-8x+41=0</span>, o sea <span class=\"tex\">(y-3)^2=8x-32=8(x-4)</span>. El vértice es <span class=\"tex\">V=(4,3)</span>.</p>\n<p><b>Paso 2: el centro de la hipérbola.</b> De <span class=\"tex\">\\frac{(x+2)^2}{12}-\\frac{(y-5)^2}{14}=1</span> se lee <span class=\"tex\">C=(-2,5)</span>.</p>\n<p><b>Paso 3: el radio.</b> La circunferencia con centro <span class=\"tex\">C</span> que pasa por <span class=\"tex\">V</span> tiene radio igual a la distancia <span class=\"tex\">d(C,V)=\\sqrt{(4-(-2))^2+(3-5)^2}=\\sqrt{36+4}=\\sqrt{40}</span>.</p>\n<p>La ecuación es <span class=\"tex\">(x+2)^2+(y-5)^2=40</span>; el radio exacto es <span class=\"tex\">\\sqrt{40}=2\\sqrt{10}</span> (no <span class=\"tex\">40</span>, que es <span class=\"tex\">r^2</span>).</p>"
 }
]);

registerExercises('algebra', '5', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 13 · ej. 7</span>Indicá la opción que muestra el centro <span class=\"tex\">C</span> y radio <span class=\"tex\">r</span> de la circunferencia de ecuación <span class=\"tex\">2x^2+2y^2=-3x+y-\\frac{9}{8}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">C=\\left(-\\frac{3}{4};\\frac{1}{4}\\right)</span> y <span class=\"tex\">r=\\frac{1}{16}</span>",
   "<span class=\"tex\">C=\\left(-\\frac{3}{4};\\frac{1}{4}\\right)</span> y <span class=\"tex\">r=4</span>",
   "<span class=\"tex\">C=\\left(-\\frac{3}{4};\\frac{1}{4}\\right)</span> y <span class=\"tex\">r=\\frac{1}{4}</span>",
   "<span class=\"tex\">C=\\left(-\\frac{3}{4};-\\frac{1}{4}\\right)</span> y <span class=\"tex\">r=\\frac{1}{4}</span>"
  ],
  "c": 2,
  "ex": "<p>Divido por <span class=\"tex\">2</span> para que <span class=\"tex\">x^2</span> e <span class=\"tex\">y^2</span> queden con coeficiente <span class=\"tex\">1</span> y paso todo a la izquierda: <span class=\"tex\">x^2+y^2+\\frac32x-\\frac12y+\\frac{9}{16}=0</span>. Completo cuadrados: <span class=\"tex\">\\left(x+\\frac34\\right)^2-\\frac{9}{16}+\\left(y-\\frac14\\right)^2-\\frac{1}{16}+\\frac{9}{16}=0</span>, es decir <span class=\"tex\">\\left(x+\\frac34\\right)^2+\\left(y-\\frac14\\right)^2=\\frac{1}{16}</span>.</p>\n<p>Centro <span class=\"tex\">\\left(-\\frac34,\\frac14\\right)</span> y <span class=\"tex\">r^2=\\frac{1}{16}</span>, o sea <span class=\"tex\">r=\\frac14</span>. Es la <b>(C)</b>.</p>\n<p>(A) toma <span class=\"tex\">r=\\frac{1}{16}</span>, que es <span class=\"tex\">r^2</span>. (B) <span class=\"tex\">r=4</span> viene de invertir el radio. (D) tiene el centro con la segunda coordenada de signo cambiado: <span class=\"tex\">-\\frac14</span> en lugar de <span class=\"tex\">\\frac14</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 9 · ej. 7</span>Indicá la opción que muestra la ecuación de la hipérbola cuyos focos son <span class=\"tex\">(-12;0)</span> y <span class=\"tex\">(12;0)</span> y cuya distancia entre sus vértices es <span class=\"tex\">12</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\frac{y^2}{36}-\\frac{x^2}{108}=1</span>",
   "<span class=\"tex\">\\frac{y^2}{108}-\\frac{x^2}{36}=1</span>",
   "<span class=\"tex\">\\frac{x^2}{108}-\\frac{y^2}{36}=1</span>",
   "<span class=\"tex\">\\frac{x^2}{36}-\\frac{y^2}{108}=1</span>"
  ],
  "c": 3,
  "ex": "<p>Focos <span class=\"tex\">(\\pm12,0)</span>: el centro es <span class=\"tex\">(0,0)</span>, el eje focal es el eje <span class=\"tex\">x</span> y <span class=\"tex\">c=12</span>. La distancia entre vértices es <span class=\"tex\">2a=12</span>, entonces <span class=\"tex\">a=6</span> y <span class=\"tex\">a^2=36</span>. Por la relación de la hipérbola, <span class=\"tex\">b^2=c^2-a^2=144-36=108</span>. Con eje focal horizontal la ecuación es <span class=\"tex\">\\dfrac{x^2}{36}-\\dfrac{y^2}{108}=1</span>: la <b>(D)</b>.</p>\n<p>(A) y (B) tienen el término positivo en <span class=\"tex\">y</span>: eje focal vertical, no coincide con los focos sobre el eje <span class=\"tex\">x</span>. (C) tiene eje focal horizontal pero con <span class=\"tex\">a^2=108</span> y <span class=\"tex\">b^2=36</span>: los valores intercambiados, y su distancia entre vértices sería <span class=\"tex\">2\\sqrt{108}\\approx20{,}8</span>, no <span class=\"tex\">12</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 5 · ej. 8</span>Considerá la parábola de ecuación <span class=\"tex\">y^2-5x+4=8y</span>. Indicá la opción que muestra la ecuación de su directriz y su foco. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">y=\\frac{5}{2}</span>; <span class=\"tex\">F=(0{,}8;4)</span>",
   "<span class=\"tex\">x=3{,}65</span>; <span class=\"tex\">F=(1{,}15;4)</span>",
   "<span class=\"tex\">x=2{,}4</span>; <span class=\"tex\">F=(2{,}5;4)</span>",
   "<span class=\"tex\">x=-3{,}65</span>; <span class=\"tex\">F=(-1{,}15;4)</span>"
  ],
  "c": 3,
  "ex": "<p><span class=\"tex\">y^2-5x+4=8y</span>. Agrupo: <span class=\"tex\">y^2-8y=5x-4</span>. Completo: <span class=\"tex\">(y-4)^2-16=5x-4</span>, o sea <span class=\"tex\">(y-4)^2=5x+12=5\\left(x+\\frac{12}{5}\\right)=5(x+2{,}4)</span>.</p>\n<p>Es una parábola de eje horizontal, vértice <span class=\"tex\">(-2{,}4;\\ 4)</span>, con <span class=\"tex\">4c=5</span>, o sea <span class=\"tex\">c=1{,}25</span> y abre hacia la derecha. Foco: <span class=\"tex\">(-2{,}4+1{,}25;\\ 4)=(-1{,}15;\\ 4)</span>. Directriz: <span class=\"tex\">x=-2{,}4-1{,}25=-3{,}65</span>. Es la <b>(D)</b>.</p>\n<p>(A) da una directriz horizontal (<span class=\"tex\">y=\\frac52</span>): no puede ser, porque el eje de la parábola es horizontal y la directriz es perpendicular al eje. (B) tiene la directriz a la derecha del foco, así que la parábola abriría hacia la izquierda, y la ecuación abre hacia la derecha. (C) tiene foco y directriz a sólo <span class=\"tex\">0{,}1</span> de distancia, pero tienen que estar a <span class=\"tex\">2c=2{,}5</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 1 · ej. 7</span>Indicá el valor que debe tomar <span class=\"tex\">k\\in\\mathbb{R}</span> para que <span class=\"tex\">36y^2+4x^2-2ky=27</span> corresponda a la ecuación de una elipse con centro <span class=\"tex\">(0;0{,}5)</span> <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">k=18</span>",
   "<span class=\"tex\">k=-0{,}5</span>",
   "<span class=\"tex\">k=0</span>",
   "<span class=\"tex\">k=-18</span>"
  ],
  "c": 0,
  "ex": "<p><span class=\"tex\">36y^2+4x^2-2ky=27</span>. Divido por <span class=\"tex\">36</span>: <span class=\"tex\">y^2-\\frac{k}{18}y+\\frac{x^2}{9}=\\frac34</span>. Completo en <span class=\"tex\">y</span>: <span class=\"tex\">\\left(y-\\frac{k}{36}\\right)^2-\\frac{k^2}{1296}+\\frac{x^2}{9}=\\frac34</span>, o sea <span class=\"tex\">\\dfrac{x^2}{9}+\\left(y-\\frac{k}{36}\\right)^2=\\frac34+\\frac{k^2}{1296}</span>.</p>\n<p>El centro es <span class=\"tex\">\\left(0,\\frac{k}{36}\\right)</span>. Para que sea <span class=\"tex\">(0;0{,}5)</span>: <span class=\"tex\">\\frac{k}{36}=\\frac12</span> y <span class=\"tex\">k=18</span>. Es la <b>(A)</b>.</p>\n<p>(B) <span class=\"tex\">k=-0{,}5</span> confunde <span class=\"tex\">k</span> con la coordenada del centro. (C) <span class=\"tex\">k=0</span> deja el centro en <span class=\"tex\">(0,0)</span>. (D) <span class=\"tex\">k=-18</span> lleva el centro a <span class=\"tex\">(0;-0{,}5)</span>: signo cambiado.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 18/09/2024 · tema 5 · ej. 7</span>Considerá las siguientes cónicas: <span class=\"tex\">M=\\{(x,y)\\in\\mathbb{R}^2 : (x+4)^2+(y+3)^2=9\\}</span>, <span class=\"tex\">N=\\{(x,y)\\in\\mathbb{R}^2 : 3x^2+y^2+6y=-6\\}</span>. Indicá la única opción que muestra una afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">M</span> y <span class=\"tex\">N</span> no se intersecan en ningún punto.",
   "<span class=\"tex\">M</span> y <span class=\"tex\">N</span> se intersecan en exactamente dos puntos.",
   "<span class=\"tex\">M</span> y <span class=\"tex\">N</span> se intersecan en un único punto.",
   "<span class=\"tex\">M</span> y <span class=\"tex\">N</span> se intersecan en más de dos puntos."
  ],
  "c": 2,
  "ex": "<p><span class=\"tex\">M</span>: circunferencia de centro <span class=\"tex\">(-4,-3)</span> y radio <span class=\"tex\">3</span>; ocupa <span class=\"tex\">x\\in[-7,-1]</span>. <span class=\"tex\">N</span>: <span class=\"tex\">3x^2+y^2+6y=-6</span> se completa como <span class=\"tex\">3x^2+(y+3)^2=3</span>, es decir <span class=\"tex\">x^2+\\frac{(y+3)^2}{3}=1</span>: elipse de centro <span class=\"tex\">(0,-3)</span>, semieje <span class=\"tex\">1</span> horizontal y <span class=\"tex\">\\sqrt3</span> vertical; ocupa <span class=\"tex\">x\\in[-1,1]</span>.</p>\n<p>Los rangos de <span class=\"tex\">x</span> sólo se tocan en <span class=\"tex\">x=-1</span>. Con <span class=\"tex\">x=-1</span>: en <span class=\"tex\">M</span>, <span class=\"tex\">(-1+4)^2+(y+3)^2=9</span> da <span class=\"tex\">(y+3)^2=0</span>, o sea <span class=\"tex\">y=-3</span>; en <span class=\"tex\">N</span>, <span class=\"tex\">1+\\frac{(y+3)^2}{3}=1</span> da también <span class=\"tex\">y=-3</span>. Se cortan <b>en un único punto, <span class=\"tex\">(-1,-3)</span></b>: la <b>(C)</b> (son tangentes por fuera).</p>\n<p>(A) es falsa porque ese punto pertenece a ambas. (B) y (D) exigirían más de un punto en común, pero los rangos de <span class=\"tex\">x</span> sólo se superponen en <span class=\"tex\">x=-1</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 21/02/2024 · tema 1 · ej. 4</span>Elegí la única opción que muestra las ecuaciones de las asíntotas de la hipérbola: <span class=\"tex\">-4x^2+16y^2+4x+32y-49=0</span> <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">2x-4y=-5;\\ -2x-4y=-3</span>",
   "<span class=\"tex\">2x-4y=-5;\\ 2x+4y=5</span>",
   "<span class=\"tex\">2x-4y=5;\\ -2x-4y=3</span>",
   "<span class=\"tex\">-2x+4y=-3;\\ 2x-4y=3</span>"
  ],
  "c": 2,
  "ex": "<p><span class=\"tex\">-4x^2+16y^2+4x+32y-49=0</span>. Agrupo: <span class=\"tex\">16(y^2+2y)-4(x^2-x)=49</span>. Completo: <span class=\"tex\">16\\big[(y+1)^2-1\\big]-4\\big[(x-\\tfrac12)^2-\\tfrac14\\big]=49</span>, o sea <span class=\"tex\">16(y+1)^2-4(x-\\tfrac12)^2=49+16-1=64</span>. Divido por <span class=\"tex\">64</span>:</p>\n<p><div class=\"tex\">\\frac{(y+1)^2}{4}-\\frac{(x-\\frac12)^2}{16}=1.</div></p>\n<p>Eje focal vertical, <span class=\"tex\">a=2</span>, <span class=\"tex\">b=4</span>, centro <span class=\"tex\">\\left(\\tfrac12,-1\\right)</span>. Asíntotas: <span class=\"tex\">y+1=\\pm\\frac{a}{b}\\left(x-\\tfrac12\\right)=\\pm\\frac12\\left(x-\\tfrac12\\right)</span>. Multiplico por <span class=\"tex\">4</span>: <span class=\"tex\">4y+4=\\pm(2x-1)</span>. Con <span class=\"tex\">+</span>: <span class=\"tex\">2x-4y=5</span>; con <span class=\"tex\">-</span>: <span class=\"tex\">-2x-4y=3</span>. Es la <b>(C)</b>.</p>\n<p>Chequeo: las dos rectas pasan por el centro: <span class=\"tex\">2\\cdot\\frac12-4(-1)=5</span> ✓ y <span class=\"tex\">-2\\cdot\\frac12-4(-1)=3</span> ✓.</p>\n<p>(A) <span class=\"tex\">2x-4y=-5</span> y <span class=\"tex\">-2x-4y=-3</span> no pasan por el centro (en el centro dan <span class=\"tex\">5</span> y <span class=\"tex\">3</span>). (B) <span class=\"tex\">2x-4y=-5</span> tampoco, y <span class=\"tex\">2x+4y=5</span> en el centro da <span class=\"tex\">-3</span>. (D) <span class=\"tex\">-2x+4y=-3</span> en el centro da <span class=\"tex\">-5</span>, y <span class=\"tex\">2x-4y=3</span> da <span class=\"tex\">5</span>: ninguna coincide.</p>"
 }
]);

registerReveals('algebra', '6', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 19/02/2025 · tema 1 · ej. 5</span>Considerá la matriz <span class=\"tex\">A=\\begin{pmatrix}1 &amp; -2 &amp; 1\\\\ -1 &amp; 1 &amp; 2\\\\ 1 &amp; -2 &amp; 3\\end{pmatrix}</span> Calculá las coordenadas de la matriz <span class=\"tex\">B</span> de manera tal que se verifique la siguiente igualdad: <span class=\"tex\">A\\cdot B=A^2+3\\cdot A</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">B=\\begin{pmatrix}4 &amp; -2 &amp; 1\\\\ -1 &amp; 4 &amp; 2\\\\ 1 &amp; -2 &amp; 6\\end{pmatrix}</span>",
  "sol": "<p>No hace falta calcular <span class=\"tex\">A^2</span>: saco factor común <span class=\"tex\">A</span> a la derecha y despejo con la inversa.</p>\n<p><span class=\"tex\">A</span> es inversible porque <span class=\"tex\">\\det(A)=-2\\neq0</span>. Multiplico a izquierda por <span class=\"tex\">A^{-1}</span> ambos miembros:</p>\n<div class=\"tex\">A\\cdot B=A^2+3A=A\\,(A+3I)\\ \\Rightarrow\\ A^{-1}A\\,B=A^{-1}A\\,(A+3I)\\ \\Rightarrow\\ B=A+3I.</div>\n<p>Sumo <span class=\"tex\">3</span> a la diagonal de <span class=\"tex\">A</span>:</p>\n<div class=\"tex\">B=\\begin{pmatrix}1+3&amp;-2&amp;1\\\\-1&amp;1+3&amp;2\\\\1&amp;-2&amp;3+3\\end{pmatrix}=\\begin{pmatrix}4&amp;-2&amp;1\\\\-1&amp;4&amp;2\\\\1&amp;-2&amp;6\\end{pmatrix}.</div>\n<p>Es la respuesta oficial. Moraleja: si el enunciado muestra <span class=\"tex\">A\\cdot B=A^2+kA</span>, la matriz buscada es <span class=\"tex\">B=A+kI</span> y no hay que invertir nada.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 19/02/2025 · tema 2 · ej. 5</span>Considerá la matriz <span class=\"tex\">A=\\begin{pmatrix}2 &amp; 3 &amp; -3\\\\ 4 &amp; -1 &amp; 2\\\\ -1 &amp; 2 &amp; -1\\end{pmatrix}</span> Calculá las coordenadas de la matriz <span class=\"tex\">B</span> de manera tal que se verifique la siguiente igualdad: <span class=\"tex\">A\\cdot B=4\\cdot A+A^2</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">B=\\begin{pmatrix}6 &amp; 3 &amp; -3\\\\ 4 &amp; 3 &amp; 2\\\\ -1 &amp; 2 &amp; 3\\end{pmatrix}</span>",
  "sol": "<p>Es el mismo tipo: <span class=\"tex\">A\\cdot B=4A+A^2=A\\,(4I+A)</span>. <span class=\"tex\">A</span> es inversible (<span class=\"tex\">\\det(A)=-21\\neq0</span>), entonces multiplicando por <span class=\"tex\">A^{-1}</span> a izquierda:</p>\n<div class=\"tex\">B=4I+A=\\begin{pmatrix}2+4&amp;3&amp;-3\\\\4&amp;-1+4&amp;2\\\\-1&amp;2&amp;-1+4\\end{pmatrix}=\\begin{pmatrix}6&amp;3&amp;-3\\\\4&amp;3&amp;2\\\\-1&amp;2&amp;3\\end{pmatrix}.</div>\n<p>Verificación de un coeficiente: <span class=\"tex\">(AB)_{11}=2\\cdot6+3\\cdot4+(-3)(-1)=27</span> y <span class=\"tex\">(4A+A^2)_{11}=4\\cdot2+(2\\cdot2+3\\cdot4+(-3)(-1))=8+19=27</span>. Coincide.</p>"
 }
]);

registerExercises('algebra', '6', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 21/02/2024 · tema 2 · ej. 5</span>Consideremos las matrices: <span class=\"tex\">A=\\begin{pmatrix}3&amp;-2&amp;-1\\\\9&amp;2&amp;-1\\end{pmatrix}</span>; <span class=\"tex\">B=\\begin{pmatrix}0&amp;-2&amp;0\\\\3&amp;-4&amp;1\\\\1&amp;-1&amp;2\\end{pmatrix}</span> y <span class=\"tex\">C=B^2</span>. La matriz <span class=\"tex\">D=A\\cdot C-2A</span>. Indicá la opción que muestra el valor del coeficiente <span class=\"tex\">d_{12}</span> de la matriz <span class=\"tex\">D</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">-10</span>",
   "<span class=\"tex\">93</span>",
   "<span class=\"tex\">10</span>",
   "<span class=\"tex\">-93</span>"
  ],
  "c": 2,
  "ex": "<p>Se pide sólo <span class=\"tex\">d_{12}</span>, así que no hace falta armar toda <span class=\"tex\">D</span>. Primero necesito <span class=\"tex\">C=B^2</span>; para la fila 1 de <span class=\"tex\">A\\cdot C</span> alcanza la 2da columna de <span class=\"tex\">C</span>, que es <span class=\"tex\">B</span> por la 2da columna de <span class=\"tex\">B</span>, <span class=\"tex\">(-2;-4;-1)</span>:</p>\n<div class=\"tex\">C_{\\cdot 2}=\\begin{pmatrix}0&amp;-2&amp;0\\\\3&amp;-4&amp;1\\\\1&amp;-1&amp;2\\end{pmatrix}\\begin{pmatrix}-2\\\\-4\\\\-1\\end{pmatrix}=\\begin{pmatrix}8\\\\-6+16-1\\\\-2+4-2\\end{pmatrix}=\\begin{pmatrix}8\\\\9\\\\0\\end{pmatrix}.</div>\n<p>La fila 1 de <span class=\"tex\">A</span> es <span class=\"tex\">(3;-2;-1)</span>, entonces <span class=\"tex\">(AC)_{12}=3\\cdot8+(-2)\\cdot9+(-1)\\cdot0=24-18=6</span>. Como <span class=\"tex\">D=AC-2A</span> y <span class=\"tex\">a_{12}=-2</span>:</p>\n<div class=\"tex\">d_{12}=6-2\\cdot(-2)=6+4=10.</div>\n<p>Es la opción <b>(C)</b>. Armando todo <span class=\"tex\">D</span> se obtiene <span class=\"tex\">\\begin{pmatrix}-1&amp;10&amp;-3\\\\-93&amp;86&amp;-23\\end{pmatrix}</span>.</p>\n<p>(A) <span class=\"tex\">-10</span> es el opuesto de <span class=\"tex\">d_{12}</span>: tiene el signo cambiado. (B) <span class=\"tex\">93</span> y (D) <span class=\"tex\">-93</span> no son <span class=\"tex\">d_{12}</span>: <span class=\"tex\">-93</span> es el coeficiente <span class=\"tex\">d_{21}</span> (fila 2, columna 1), y <span class=\"tex\">93</span> es su opuesto; se obtienen confundiendo los índices de fila y columna.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 1</span>Considerá las matrices <span class=\"tex\">A=\\begin{pmatrix} 0 &amp; 9 &amp; -2 &amp; 5 \\\\ 0 &amp; 0 &amp; 1 &amp; 4 \\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix} 0 &amp; -2 &amp; 3 &amp; -2 \\\\ 1 &amp; 6 &amp; 0 &amp; 6 \\\\ -3 &amp; 3 &amp; 1 &amp; 3 \\\\ -1 &amp; -4 &amp; 0 &amp; -4 \\end{pmatrix}</span>, <span class=\"tex\">C=\\begin{pmatrix} 5 &amp; -7 &amp; 1 \\\\ 1 &amp; 1 &amp; -1 \\\\ -6 &amp; 6 &amp; 0 \\end{pmatrix}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Solo las matrices A y C son invertibles.",
   "La matriz C es la única invertible.",
   "Todas son invertibles.",
   "Ninguna de ellas es invertible."
  ],
  "c": 3,
  "ex": "<p>Reviso cada matriz con la secuencia: cuadrada, columnas o filas dependientes, determinante.</p>\n<p><b><span class=\"tex\">A</span></b> es de <span class=\"tex\">2\\times4</span>: no es cuadrada, entonces no es inversible.</p>\n<p><b><span class=\"tex\">B</span></b> es de <span class=\"tex\">4\\times4</span> pero la 2da y la 4ta columna son iguales, <span class=\"tex\">(-2;6;3;-4)</span>. Con dos columnas iguales el determinante es 0, entonces no es inversible.</p>\n<p><b><span class=\"tex\">C</span></b>: busco si una fila es combinación de las otras. Pruebo <span class=\"tex\">F_3=aF_1+bF_2</span>: de la 1ra coordenada <span class=\"tex\">5a+b=-6</span> y de la 2da <span class=\"tex\">-7a+b=6</span>; restando, <span class=\"tex\">12a=-12</span>, <span class=\"tex\">a=-1</span>, <span class=\"tex\">b=-1</span>. Con la 3ra coordenada: <span class=\"tex\">a\\cdot1+b\\cdot(-1)=-1+1=0</span>, que coincide. Entonces <span class=\"tex\">F_3=-F_1-F_2</span>, <span class=\"tex\">\\det(C)=0</span> y no es inversible.</p>\n<p>Ninguna es inversible: <b>(D)</b>. Las otras dicen que alguna sí lo es: (A) dice que <span class=\"tex\">A</span> y <span class=\"tex\">C</span> lo son, pero <span class=\"tex\">A</span> no es cuadrada y <span class=\"tex\">\\det(C)=0</span>; (B) dice que <span class=\"tex\">C</span> lo es, falso porque <span class=\"tex\">\\det(C)=0</span>; (C) dice que todas, falso por las tres razones anteriores.</p>"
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
  "ex": "<p>Calculo el rango de cada una.</p>\n<p><b><span class=\"tex\">A</span></b>: <span class=\"tex\">F_2-F_1=(6;-6;0)=F_3</span>, entonces <span class=\"tex\">F_3</span> depende de <span class=\"tex\">F_1</span> y <span class=\"tex\">F_2</span>. <span class=\"tex\">F_1</span> y <span class=\"tex\">F_2</span> no son múltiplos, así que <span class=\"tex\">\\operatorname{rg}(A)=2</span>.</p>\n<p><b><span class=\"tex\">B</span></b> (<span class=\"tex\">3\\times4</span>): la 2da y la 4ta columna son iguales; me quedo con las 3 primeras columnas, <span class=\"tex\">\\begin{pmatrix}1&amp;2&amp;3\\\\1&amp;-5&amp;1\\\\-2&amp;-11&amp;-8\\end{pmatrix}</span>. Con <span class=\"tex\">F_2-F_1\\to F_2</span> y <span class=\"tex\">F_3+2F_1\\to F_3</span> queda <span class=\"tex\">\\begin{pmatrix}1&amp;2&amp;3\\\\0&amp;-7&amp;-2\\\\0&amp;-7&amp;-2\\end{pmatrix}</span>, y <span class=\"tex\">F_3-F_2</span> da una fila de ceros. Entonces <span class=\"tex\">\\operatorname{rg}(B)=2</span>.</p>\n<p><b><span class=\"tex\">C</span></b>: reordenando las filas (la 3ra arriba) queda triangular, <span class=\"tex\">\\begin{pmatrix}-10&amp;\\frac25&amp;5\\\\0&amp;7&amp;\\frac12\\\\0&amp;0&amp;8\\end{pmatrix}</span>, con los tres pivotes no nulos: <span class=\"tex\">\\operatorname{rg}(C)=3</span>.</p>\n<p>Los rangos son <span class=\"tex\">2,\\ 2,\\ 3</span>, y la verdadera es <b>(B)</b>: <span class=\"tex\">\\operatorname{rg}(A)=\\operatorname{rg}(B)=2</span>. (A) es falsa porque <span class=\"tex\">A</span> y <span class=\"tex\">B</span> tienen el mismo rango; (C) es falsa porque <span class=\"tex\">C</span> tiene rango 3; (D) es falsa porque <span class=\"tex\">\\operatorname{rg}(B)=2</span>, no 3.</p>"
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
  "ex": "<p>Primero la inversa de <span class=\"tex\">C=\\begin{pmatrix}2&amp;1\\\\3&amp;2\\end{pmatrix}</span>: <span class=\"tex\">\\det(C)=4-3=1</span>, entonces <span class=\"tex\">C^{-1}=\\begin{pmatrix}2&amp;-1\\\\-3&amp;2\\end{pmatrix}</span>.</p>\n<p>Producto (fila por columna):</p>\n<div class=\"tex\">B\\cdot C^{-1}=\\begin{pmatrix}-1&amp;4\\\\2&amp;0\\end{pmatrix}\\begin{pmatrix}2&amp;-1\\\\-3&amp;2\\end{pmatrix}=\\begin{pmatrix}-2-12&amp;1+8\\\\4&amp;-2\\end{pmatrix}=\\begin{pmatrix}-14&amp;9\\\\4&amp;-2\\end{pmatrix}.</div>\n<p>Transpuesta: <span class=\"tex\">A^t=\\begin{pmatrix}1&amp;0\\\\-1&amp;3\\end{pmatrix}</span>, entonces <span class=\"tex\">3A^t=\\begin{pmatrix}3&amp;0\\\\-3&amp;9\\end{pmatrix}</span>. Sumo:</p>\n<div class=\"tex\">D=\\begin{pmatrix}-14+3&amp;9+0\\\\4-3&amp;-2+9\\end{pmatrix}=\\begin{pmatrix}-11&amp;9\\\\1&amp;7\\end{pmatrix}.</div>\n<p>Es la opción <b>(C)</b>. (A) es sólo <span class=\"tex\">3A^t</span> (falta sumar <span class=\"tex\">B\\cdot C^{-1}</span>); (B) es sólo <span class=\"tex\">B\\cdot C^{-1}</span> (falta sumar <span class=\"tex\">3A^t</span>); (D) tiene <span class=\"tex\">5</span> en la posición <span class=\"tex\">(1,1)</span>, y ese coeficiente tendría que ser <span class=\"tex\">-14+3=-11</span>.</p>"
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
  "ex": "<p>Hago el producto <span class=\"tex\">A\\cdot B</span> fila por columna, con <span class=\"tex\">B=(1;2;-1)^t</span>:</p>\n<div class=\"tex\">A\\cdot B=\\begin{pmatrix}k\\cdot1+1\\cdot2+m\\cdot(-1)\\\\k\\cdot1+(-1)\\cdot2+2\\cdot(-1)\\\\2\\cdot1+m\\cdot2+(-3)(-1)\\end{pmatrix}=\\begin{pmatrix}k+2-m\\\\k-4\\\\2m+5\\end{pmatrix}.</div>\n<p>Igualo con <span class=\"tex\">C=(1;-8;-1)^t</span> fila por fila: <span class=\"tex\">k-4=-8\\Rightarrow k=-4</span>; <span class=\"tex\">2m+5=-1\\Rightarrow m=-3</span>; y la 1ra fila lo confirma: <span class=\"tex\">-4+2-(-3)=1</span>. Es la opción <b>(A)</b>: <span class=\"tex\">k=-4,\\ m=-3</span>.</p>\n<p>Las demás fallan en la 2da fila, <span class=\"tex\">k-4=-8</span>: (B) <span class=\"tex\">k=3</span> da <span class=\"tex\">-1</span>; (C) <span class=\"tex\">k=-3</span> da <span class=\"tex\">-7</span>; (D) <span class=\"tex\">k=4</span> da <span class=\"tex\">0</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 18/02/2026 · tema 2 · ej. 5</span>Considerá las matrices <span class=\"tex\">A,B\\in\\mathbb{R}^{3\\times3}</span> tales que <span class=\"tex\">A=\\begin{pmatrix} 1 &amp; 2 &amp; -1 \\\\ 0 &amp; 1 &amp; 3 \\\\ 4 &amp; 0 &amp; -1 \\end{pmatrix}</span> y <span class=\"tex\">B=\\begin{pmatrix} 4 &amp; -4 &amp; k \\\\ -10 &amp; 0 &amp; 0 \\\\ -1 &amp; -5 &amp; k \\end{pmatrix}</span>. Elegí la única opción que muestra para qué valores de <span class=\"tex\">k\\in\\mathbb{R}</span> se verifica <span class=\"tex\">A^2+B=A^t</span> <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">-2</span>",
   "Para ningún valor de <span class=\"tex\">k</span>.",
   "<span class=\"tex\">2</span> y <span class=\"tex\">-2</span>"
  ],
  "c": 2,
  "ex": "<p>Calculo <span class=\"tex\">A^2</span> fila por columna:</p>\n<div class=\"tex\">A^2=\\begin{pmatrix}1&amp;2&amp;-1\\\\0&amp;1&amp;3\\\\4&amp;0&amp;-1\\end{pmatrix}^2=\\begin{pmatrix}-3&amp;4&amp;6\\\\12&amp;1&amp;0\\\\0&amp;8&amp;-3\\end{pmatrix},\\qquad A^t=\\begin{pmatrix}1&amp;0&amp;4\\\\2&amp;1&amp;0\\\\-1&amp;3&amp;-1\\end{pmatrix}.</div>\n<p>Entonces <span class=\"tex\">A^2+B=\\begin{pmatrix}1&amp;0&amp;k+6\\\\2&amp;1&amp;0\\\\-1&amp;3&amp;k-3\\end{pmatrix}</span> y se pide que sea igual a <span class=\"tex\">A^t</span>. Las posiciones sin <span class=\"tex\">k</span> coinciden. Quedan dos ecuaciones: <span class=\"tex\">k+6=4\\Rightarrow k=-2</span> y <span class=\"tex\">k-3=-1\\Rightarrow k=2</span>. No se cumplen a la vez, así que no existe ningún <span class=\"tex\">k</span>: <b>(C)</b>.</p>\n<p>(A) <span class=\"tex\">k=2</span> cumple la última pero no la primera; (B) <span class=\"tex\">k=-2</span> cumple la primera pero no la última; (D) pide que valgan los dos, y eso es imposible.</p>"
 }
]);

registerReveals('algebra', '7', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 21/02/2024 · tema 1 · ej. 5</span>Sea <span class=\"tex\">k\\in\\mathbb{R}</span> y la matriz <span class=\"tex\">A=\\begin{pmatrix}3&amp;-2&amp;0\\\\-1&amp;3k&amp;-1\\\\1&amp;k&amp;2\\end{pmatrix}</span>. Indicá el valor exacto de <span class=\"tex\">k</span> de modo que la matriz <span class=\"tex\">A</span> no resulte inversible. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">k=\\frac{2}{21}</span>",
  "sol": "<p><span class=\"tex\">A</span> no es inversible exactamente cuando <span class=\"tex\">\\det(A)=0</span> (la resolución oficial lo escribe al revés por un error de redacción: <b>inversible es determinante distinto de cero</b>).</p>\n<p>Desarrollo por la 1ra fila, <span class=\"tex\">A=\\begin{pmatrix}3&amp;-2&amp;0\\\\-1&amp;3k&amp;-1\\\\1&amp;k&amp;2\\end{pmatrix}</span>:</p>\n<div class=\"tex\">\\det(A)=3\\begin{vmatrix}3k&amp;-1\\\\k&amp;2\\end{vmatrix}-(-2)\\begin{vmatrix}-1&amp;-1\\\\1&amp;2\\end{vmatrix}+0=3\\,(6k+k)+2\\,(-2+1)=21k-2.</div>\n<p><span class=\"tex\">21k-2=0\\iff k=\\dfrac{2}{21}</span>. Es el único valor, y coincide con la respuesta oficial.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 10/07/2024 · tema 1 · ej. 5</span>Considerá las matrices <span class=\"tex\">A=\\begin{pmatrix} k &amp; -1 &amp; 0 \\\\ 0 &amp; 2 &amp; 0 \\\\ k &amp; 1 &amp; -1 \\end{pmatrix}</span> y <span class=\"tex\">B=\\begin{pmatrix} -1 &amp; 3 &amp; 2 \\\\ 4 &amp; -1 &amp; 1 \\\\ 1 &amp; -2 &amp; -3 \\end{pmatrix}</span>. Calculá el valor de <span class=\"tex\">k\\in\\mathbb{R}-\\{0\\}</span> de manera tal que el determinante de <span class=\"tex\">AB+A^2</span> sea nulo. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">9</span>",
  "sol": "<p>Saco factor común <span class=\"tex\">A</span> a la izquierda: <span class=\"tex\">AB+A^2=A\\,(B+A)</span>. Entonces <span class=\"tex\">\\det(AB+A^2)=\\det(A)\\cdot\\det(A+B)</span>.</p>\n<p><span class=\"tex\">\\det(A)</span> con <span class=\"tex\">A=\\begin{pmatrix}k&amp;-1&amp;0\\\\0&amp;2&amp;0\\\\k&amp;1&amp;-1\\end{pmatrix}</span>: desarrollo por la 2da fila, que sólo tiene el <span class=\"tex\">2</span>: <span class=\"tex\">\\det(A)=2\\begin{vmatrix}k&amp;0\\\\k&amp;-1\\end{vmatrix}=2\\cdot(-k)=-2k</span>.</p>\n<p>La suma es <span class=\"tex\">A+B=\\begin{pmatrix}k-1&amp;2&amp;2\\\\4&amp;1&amp;1\\\\k+1&amp;-1&amp;-4\\end{pmatrix}</span>. Por la 1ra fila:</p>\n<div class=\"tex\">\\det(A+B)=(k-1)(1\\cdot(-4)-1\\cdot(-1))-2\\,(4\\cdot(-4)-1\\cdot(k+1))+2\\,(4\\cdot(-1)-1\\cdot(k+1))=-3(k-1)+2(k+17)-2(k+5)=-3k+27.</div>\n<p>Entonces <span class=\"tex\">\\det(AB+A^2)=(-2k)(27-3k)=0\\iff k=0</span> o <span class=\"tex\">k=9</span>. Como el enunciado pide <span class=\"tex\">k\\neq0</span>, queda <span class=\"tex\">k=9</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 10/12/2025 · tema 1 · ej. 5</span>Considerá las matrices <span class=\"tex\">A,B\\in\\mathbb{R}^{3\\times3}</span> tales que <span class=\"tex\">A=\\begin{pmatrix}2&amp;0&amp;1\\\\3&amp;2&amp;4\\\\4&amp;1&amp;7\\end{pmatrix}</span> y <span class=\"tex\">\\det\\left(\\frac{1}{3}A\\cdot B^{-1}\\right)=10</span>. Calculá el valor exacto de <span class=\"tex\">\\det(B)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">\\frac{1}{18}</span>",
  "sol": "<p>Uso las propiedades antes de hacer cuentas. Las matrices son de <span class=\"tex\">3\\times3</span>, entonces <span class=\"tex\">\\det\\!\\left(\\tfrac13 M\\right)=\\left(\\tfrac13\\right)^3\\det(M)</span>, y además <span class=\"tex\">\\det(A\\cdot B^{-1})=\\det(A)\\cdot\\dfrac{1}{\\det(B)}</span>:</p>\n<div class=\"tex\">\\det\\!\\left(\\tfrac13A\\,B^{-1}\\right)=\\frac{1}{27}\\cdot\\det(A)\\cdot\\frac{1}{\\det(B)}=10.</div>\n<p>Calculo <span class=\"tex\">\\det(A)</span> con <span class=\"tex\">A=\\begin{pmatrix}2&amp;0&amp;1\\\\3&amp;2&amp;4\\\\4&amp;1&amp;7\\end{pmatrix}</span>, por la 1ra fila: <span class=\"tex\">2\\,(14-4)-0+1\\,(3-8)=20-5=15</span>.</p>\n<p>Reemplazo: <span class=\"tex\">\\dfrac{15}{27\\,\\det(B)}=10\\Rightarrow\\det(B)=\\dfrac{15}{270}=\\dfrac{1}{18}</span>.</p>"
 }
]);

registerExercises('algebra', '7', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 2 · ej. 2</span>Considerá las matrices <span class=\"tex\">A=\\begin{pmatrix} 1 &amp; a &amp; 1 \\\\ 2 &amp; -1 &amp; 3 \\\\ 4 &amp; -7 &amp; b \\end{pmatrix}</span>, <span class=\"tex\">B=\\begin{pmatrix} 12 &amp; -21 &amp; 3b \\\\ -6 &amp; 3 &amp; -9 \\\\ 1 &amp; a &amp; 1 \\end{pmatrix}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\det(A)=-\\frac{1}{9}\\cdot\\det(B)</span>",
   "<span class=\"tex\">\\det(A)=3\\cdot\\det(B)</span>",
   "<span class=\"tex\">\\det(B)-9\\cdot\\det(A)=0</span>",
   "<span class=\"tex\">27\\cdot\\det(A)-\\det(B)=0</span>"
  ],
  "c": 2,
  "ex": "<p>Comparo las filas de <span class=\"tex\">B</span> con las de <span class=\"tex\">A</span> (las filas de <span class=\"tex\">A</span> son <span class=\"tex\">F_1=(1;a;1)</span>, <span class=\"tex\">F_2=(2;-1;3)</span> y <span class=\"tex\">F_3=(4;-7;b)</span>):</p>\n<p>La fila 1 de <span class=\"tex\">B</span> es <span class=\"tex\">(12;-21;3b)=3\\cdot F_3</span>; la fila 2 es <span class=\"tex\">(-6;3;-9)=-3\\cdot F_2</span>; la fila 3 es <span class=\"tex\">(1;a;1)=F_1</span>. O sea que <span class=\"tex\">B</span> sale de <span class=\"tex\">A</span> cambiando <span class=\"tex\">F_1</span> por <span class=\"tex\">F_3</span> de lugar (un intercambio, factor <span class=\"tex\">-1</span>) y multiplicando dos filas por <span class=\"tex\">3</span> y por <span class=\"tex\">-3</span>.</p>\n<div class=\"tex\">\\det(B)=3\\cdot(-3)\\cdot(-1)\\cdot\\det(A)=9\\,\\det(A).</div>\n<p>Entonces <span class=\"tex\">\\det(B)-9\\det(A)=0</span>: es la opción <b>(C)</b>.</p>\n<p>(A) dice <span class=\"tex\">\\det(A)=-\\frac19\\det(B)</span>, que tiene el signo equivocado (es <span class=\"tex\">+\\frac19</span>). (B) dice <span class=\"tex\">\\det(A)=3\\det(B)</span> y (D) dice <span class=\"tex\">27\\det(A)=\\det(B)</span>: ambas tienen un factor que no es <span class=\"tex\">9</span>, y no valen en general.</p>"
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
  "ex": "<p>Desarrollo <span class=\"tex\">\\det(M)</span> por la 3ra columna, que tiene dos ceros: sólo cuenta el <span class=\"tex\">2</span> de la posición <span class=\"tex\">(1,3)</span>, con signo <span class=\"tex\">(-1)^{1+3}=+</span>:</p>\n<div class=\"tex\">\\det(M)=2\\cdot\\begin{vmatrix}1&amp;-1\\\\-2&amp;r^2\\end{vmatrix}=2\\,(r^2-2)=2r^2-4.</div>\n<p><span class=\"tex\">M</span> es inversible cuando <span class=\"tex\">\\det(M)\\neq0</span>, o sea <span class=\"tex\">r^2\\neq2</span>, es decir <span class=\"tex\">r\\neq\\sqrt2</span> y <span class=\"tex\">r\\neq-\\sqrt2</span>. Es la opción <b>(B)</b>.</p>\n<p>(A) es falsa porque para <span class=\"tex\">r=0</span> el determinante vale <span class=\"tex\">-4</span> y sí es inversible; (C) es falsa porque con <span class=\"tex\">r=\\sqrt2</span> el determinante se anula; (D) es justo el conjunto de valores donde <i>no</i> es inversible.</p>"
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
  "ex": "<p>Saco factor común <span class=\"tex\">B</span> a la izquierda: <span class=\"tex\">A=4B+BC=B\\,(4I+C)</span>. Entonces <span class=\"tex\">\\det(A)=\\det(B)\\cdot\\det(4I+C)</span>.</p>\n<p>Calculo <span class=\"tex\">4I+C=\\begin{pmatrix}1&amp;-6&amp;2\\\\3&amp;0&amp;5\\\\-1&amp;2&amp;3\\end{pmatrix}</span> y desarrollo su determinante por la 1ra fila:</p>\n<div class=\"tex\">\\det(4I+C)=1\\cdot(0\\cdot3-5\\cdot2)-(-6)(3\\cdot3-5\\cdot(-1))+2\\,(3\\cdot2-0\\cdot(-1))=-10+6\\cdot14+12=86.</div>\n<p>Entonces <span class=\"tex\">\\det(A)=9\\cdot86=774</span>: opción <b>(C)</b>.</p>\n<p>(A) <span class=\"tex\">86</span> es sólo <span class=\"tex\">\\det(4I+C)</span>: se olvidó multiplicar por <span class=\"tex\">\\det(B)=9</span>. (B) <span class=\"tex\">34</span> y (D) <span class=\"tex\">342</span> no salen de ese producto.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 16/07/2025 · tema 1 · ej. 5</span>Considerá la matriz <span class=\"tex\">B=\\begin{pmatrix} 0 &amp; 0 &amp; 2-k \\\\ 4-k &amp; 3 &amp; -3 \\\\ 4 &amp; -k &amp; 2 \\end{pmatrix}</span>. Elegí la opción que muestra todos los valores de <span class=\"tex\">k\\in\\mathbb{R}</span> de manera tal que la matriz no sea invertible. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">k\\neq 6,\\ k\\neq -2,\\ k\\neq 2</span>",
   "<span class=\"tex\">k=6,\\ k=2</span>",
   "<span class=\"tex\">k=6,\\ |k|=2</span>",
   "<span class=\"tex\">k=-6,\\ k=-2</span>"
  ],
  "c": 2,
  "ex": "<p><span class=\"tex\">B</span> no es invertible si y sólo si <span class=\"tex\">\\det(B)=0</span>. Desarrollo por la 1ra fila, que tiene dos ceros: sólo cuenta el <span class=\"tex\">(2-k)</span> de la posición <span class=\"tex\">(1,3)</span>, con signo <span class=\"tex\">+</span>:</p>\n<div class=\"tex\">\\det(B)=(2-k)\\begin{vmatrix}4-k&amp;3\\\\4&amp;-k\\end{vmatrix}=(2-k)\\big[-k(4-k)-12\\big]=(2-k)(k^2-4k-12).</div>\n<p>El 2do factor es <span class=\"tex\">k^2-4k-12=(k-6)(k+2)</span> (raíces <span class=\"tex\">6</span> y <span class=\"tex\">-2</span>). Entonces <span class=\"tex\">\\det(B)=(2-k)(k-6)(k+2)</span>, que se anula para <span class=\"tex\">k=2,\\ k=6,\\ k=-2</span>. Resumido: <span class=\"tex\">k=6</span> y <span class=\"tex\">|k|=2</span>, que es la opción <b>(C)</b>.</p>\n<p>(A) enumera valores <i>distintos</i> de esos, o sea donde <span class=\"tex\">B</span> sí es invertible. (B) <span class=\"tex\">k=6,\\ k=2</span> se olvida del <span class=\"tex\">-2</span>. (D) <span class=\"tex\">k=-6,\\ k=-2</span> tiene mal el signo del <span class=\"tex\">6</span> y no incluye el <span class=\"tex\">2</span>.</p>"
 }
]);

registerReveals('algebra', '8', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 18/02/2026 · tema 1 · ej. 5</span>Considera el sistema de ecuaciones lineales <span class=\"tex\">S=\\begin{cases} x-2w=1 \\\\ y+kz+w=1 \\\\ ky+z+w=1 \\\\ x-ky-kz-3kw=-1 \\end{cases}</span> Determiná el valor exacto de la suma de todos los <span class=\"tex\">k\\in\\mathbb{R}</span> para los cuales el sistema no es compatible determinado. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">\\frac{1}{3}</span>",
  "sol": "<p>El sistema es de <span class=\"tex\">4\\times4</span>: es compatible determinado si y sólo si <span class=\"tex\">\\det(A)\\neq0</span>. Entonces \"no compatible determinado\" es <span class=\"tex\">\\det(A)=0</span> (incompatible o indeterminado).</p>\n<p><div class=\"tex\">\\det(A)=\\begin{vmatrix}1&amp;0&amp;0&amp;-2\\\\0&amp;1&amp;k&amp;1\\\\0&amp;k&amp;1&amp;1\\\\1&amp;-k&amp;-k&amp;-3k\\end{vmatrix}.</div> Hago <span class=\"tex\">F_4-F_1\\to F_4</span> (no cambia el determinante) y desarrollo por la 1ra columna, que queda con un solo <span class=\"tex\">1</span> arriba:</p>\n<div class=\"tex\">\\det(A)=\\begin{vmatrix}1&amp;k&amp;1\\\\k&amp;1&amp;1\\\\-k&amp;-k&amp;2-3k\\end{vmatrix}=(2-2k)-k\\,(3k-3k^2)+(-k^2+k)=3k^3-4k^2-k+2.</div>\n<p>(Cálculo del 3x3 por la 1ra fila: <span class=\"tex\">1\\cdot[(2-3k)+k]-k\\,[k(2-3k)+k]+1\\cdot[-k^2+k]</span>.)</p>\n<p>Busco raíces racionales (divisores de <span class=\"tex\">2</span> sobre divisores de <span class=\"tex\">3</span>): <span class=\"tex\">k=1</span> anula (<span class=\"tex\">3-4-1+2=0</span>). Con Ruffini: <span class=\"tex\">3k^3-4k^2-k+2=(k-1)(3k^2-k-2)=(k-1)(k-1)(3k+2)</span>. Entonces los valores son <span class=\"tex\">k=1</span> (doble) y <span class=\"tex\">k=-\\frac23</span>.</p>\n<p>La suma de <b>todos los valores distintos</b> de <span class=\"tex\">k</span> es <span class=\"tex\">1+\\left(-\\frac23\\right)=\\dfrac13</span>, que es la respuesta oficial.</p>"
 }
]);

registerExercises('algebra', '8', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 11/12/2024 · tema 1 · ej. 5</span>Considerá el siguiente sistema de ecuaciones: <span class=\"tex\">\\begin{cases} 3x+y+mz = 1 \\\\ x-y+2z = -2 \\\\ 5x+(m+1)y+2z = 4 \\end{cases}</span> Elegí la opción que indica el valor de <span class=\"tex\">m \\in \\mathbb{R}</span> de manera tal que el sistema sea compatible indeterminado. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">-4</span>",
   "<span class=\"tex\">4</span>",
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">-2</span>"
  ],
  "c": 2,
  "ex": "<p>El determinante de la matriz de coeficientes es <span class=\"tex\">\\begin{vmatrix}3&amp;1&amp;m\\\\1&amp;-1&amp;2\\\\5&amp;m+1&amp;2\\end{vmatrix}=m^2-4=(m-2)(m+2)</span>. Cuando <span class=\"tex\">m\\neq\\pm2</span> el sistema es compatible determinado; los casos a revisar son <span class=\"tex\">m=2</span> y <span class=\"tex\">m=-2</span>.</p>\n<p><b><span class=\"tex\">m=2</span></b>: la 3ra ecuación es combinación de las otras: <span class=\"tex\">E_3=2E_1-E_2</span> (en los coeficientes: <span class=\"tex\">2(3;1;2)-(1;-1;2)=(5;3;2)</span> y en el término independiente: <span class=\"tex\">2\\cdot1-(-2)=4</span>). Como también coincide el término independiente, sobra una ecuación y el sistema es <b>compatible indeterminado</b>.</p>\n<p><b><span class=\"tex\">m=-2</span></b>: los coeficientes cumplen <span class=\"tex\">E_3=E_1+2E_2</span> pero el término independiente de la combinación es <span class=\"tex\">1+2\\cdot(-2)=-3\\neq4</span>. Es <b>incompatible</b>.</p>\n<p>Respuesta: <b>(C)</b> <span class=\"tex\">m=2</span>. (A) <span class=\"tex\">m=-4</span> y (B) <span class=\"tex\">m=4</span> dan <span class=\"tex\">\\det=12\\neq0</span>, o sea compatible determinado. (D) <span class=\"tex\">m=-2</span> es incompatible.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 11/12/2024 · tema 2 · ej. 5</span>Considerá el siguiente sistema de ecuaciones: <span class=\"tex\">\\begin{cases} x+y+2z = 2 \\\\ -x+my+2z = 0 \\\\ 3x+mz = 4 \\end{cases}</span> Elegí la opción que indica el valor de <span class=\"tex\">m \\in \\mathbb{R}</span> de manera tal que el sistema sea incompatible. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">-2</span>",
   "<span class=\"tex\">-3</span>",
   "<span class=\"tex\">2</span>",
   "<span class=\"tex\">3</span>"
  ],
  "c": 3,
  "ex": "<p>El determinante de <span class=\"tex\">\\begin{pmatrix}1&amp;1&amp;2\\\\-1&amp;m&amp;2\\\\3&amp;0&amp;m\\end{pmatrix}</span> es <span class=\"tex\">(m-2)(m-3)</span>. Para <span class=\"tex\">m=-2</span> vale <span class=\"tex\">20</span> y para <span class=\"tex\">m=-3</span> vale <span class=\"tex\">30</span>: en esos dos casos el sistema es compatible determinado, por eso (A) y (B) no pueden ser incompatibles.</p>\n<p><b><span class=\"tex\">m=2</span></b>: <span class=\"tex\">E_3=2E_1+(-1)E_2</span> en los coeficientes (<span class=\"tex\">2(1;1;2)-(-1;2;2)=(3;0;2)</span>) y en el término independiente <span class=\"tex\">2\\cdot2-0=4</span>, que coincide con el <span class=\"tex\">4</span> de <span class=\"tex\">E_3</span>. Compatible indeterminado: descartada (C).</p>\n<p><b><span class=\"tex\">m=3</span></b>: <span class=\"tex\">E_3=\\frac94E_1-\\frac34E_2</span> en los coeficientes (<span class=\"tex\">\\frac94(1;1;2)-\\frac34(-1;3;2)=(3;0;3)</span>) pero en el término independiente da <span class=\"tex\">\\frac94\\cdot2-\\frac34\\cdot0=\\frac92\\neq4</span>. Incompatible.</p>\n<p>Respuesta: <b>(D)</b> <span class=\"tex\">m=3</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 2</span>Considerá el sistema <span class=\"tex\">\\begin{cases} 2x+2y-2kz=2 \\\\ x+2y+z=0 \\\\ 3x+5y+k^2z=k^2 \\end{cases}</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "Si <span class=\"tex\">k=2</span> el sistema es compatible indeterminado.",
   "Si <span class=\"tex\">k=-1</span> el sistema es incompatible.",
   "Si <span class=\"tex\">k=1</span> el sistema es compatible indeterminado.",
   "Si <span class=\"tex\">k=-2</span> el sistema es compatible determinado."
  ],
  "c": 2,
  "ex": "<p>Triangulo con Gauss. Hago <span class=\"tex\">E_2-\\frac12E_1\\to E_2</span> y <span class=\"tex\">E_3-\\frac32E_1\\to E_3</span>:</p>\n<div class=\"tex\">\\begin{cases}2x+2y-2kz=2\\\\ y+(k+1)z=-1\\\\ 2y+(k^2+3k)z=k^2-3\\end{cases}</div>\n<p>y después <span class=\"tex\">E_3-2E_2\\to E_3</span>:</p>\n<div class=\"tex\">\\begin{cases}2x+2y-2kz=2\\\\ y+(k+1)z=-1\\\\ (k^2+k-2)z=k^2-1\\end{cases}\\qquad\\text{o sea}\\quad (k-1)(k+2)\\,z=(k-1)(k+1).</div>\n<ul>\n<li><span class=\"tex\">k=1</span>: <span class=\"tex\">0\\cdot z=0</span>, siempre se cumple, queda una variable libre: compatible indeterminado.</li>\n<li><span class=\"tex\">k=-2</span>: <span class=\"tex\">0\\cdot z=3</span>: incompatible.</li>\n<li>Cualquier otro <span class=\"tex\">k</span>: <span class=\"tex\">z</span> se despeja y todo queda determinado.</li>\n</ul>\n<p>La verdadera es <b>(C)</b>: con <span class=\"tex\">k=1</span> es compatible indeterminado. (A) es falsa porque con <span class=\"tex\">k=2</span> es determinado; (B) es falsa porque con <span class=\"tex\">k=-1</span> también es determinado; (D) es falsa porque con <span class=\"tex\">k=-2</span> el sistema es incompatible, no determinado.</p>"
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
  "ex": "<p>Escalono la ampliada con <span class=\"tex\">a,b,c</span>. Hago <span class=\"tex\">E_2-3E_1\\to E_2</span> y <span class=\"tex\">E_3-E_1\\to E_3</span>:</p>\n<div class=\"tex\">\\begin{cases}x+2y-3z=a\\\\-7y+11z=b-3a\\\\-7y+11z=c-a\\end{cases}</div>\n<p>Las dos últimas ecuaciones tienen el mismo primer miembro, entonces para que haya solución también tienen que tener el mismo segundo miembro: <span class=\"tex\">b-3a=c-a</span>, es decir <span class=\"tex\">2a-b+c=0</span>. (Con <span class=\"tex\">E_3-E_2</span> queda <span class=\"tex\">0=2a-b+c</span>.)</p>\n<p>La condición <span class=\"tex\">2a-b+c=0</span> equivale a <span class=\"tex\">2a=b-c</span>: es la opción <b>(A)</b>.</p>\n<p>(B) pide <span class=\"tex\">2a-b+c\\neq0</span>, que es lo contrario: allí el sistema es incompatible. (C) <span class=\"tex\">2a-2b+c=0</span> tiene mal el coeficiente de <span class=\"tex\">b</span>. (D) <span class=\"tex\">2a-b=c</span> es <span class=\"tex\">2a-b-c=0</span>, con mal el signo de <span class=\"tex\">c</span>.</p>"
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
  "ex": "<p>Con las dos ecuaciones de <span class=\"tex\">S</span>: <span class=\"tex\">2E_1+3E_2</span> elimina <span class=\"tex\">x</span> y da <span class=\"tex\">-10y-10z=10</span>, es decir <span class=\"tex\">y+z=-1</span>. Con esto y la ecuación agregada <span class=\"tex\">ay+bz=0</span> puedo hallar <span class=\"tex\">y,z</span>; después <span class=\"tex\">x</span> sale de <span class=\"tex\">E_1</span>.</p>\n<p>Reemplazo <span class=\"tex\">y=-1-z</span> en <span class=\"tex\">ay+bz=0</span>: <span class=\"tex\">-a-az+bz=0</span>, o sea <span class=\"tex\">(b-a)\\,z=a</span>.</p>\n<ul>\n<li>Si <span class=\"tex\">a\\neq b</span>: <span class=\"tex\">z=\\frac{a}{b-a}</span> es único, entonces <span class=\"tex\">S'</span> es compatible determinado (por ejemplo con <span class=\"tex\">a</span> y <span class=\"tex\">b</span> opuestos y no nulos).</li>\n<li>Si <span class=\"tex\">a=b\\neq0</span>: queda <span class=\"tex\">0=a</span>, imposible: <span class=\"tex\">S'</span> es incompatible.</li>\n</ul>\n<p>(A) <span class=\"tex\">a=b=-5</span>: es el caso <span class=\"tex\">a=b\\neq0</span>, incompatible; no es determinado. (B) <span class=\"tex\">a=\\frac52,\\ b=-\\frac52</span>: <span class=\"tex\">a\\neq b</span>, determinado; no es indeterminado. (C) <span class=\"tex\">a=-11,\\ b=11</span>: <span class=\"tex\">a\\neq b</span>, determinado; no es incompatible. (D) <span class=\"tex\">a=b=-\\frac32</span>: incompatible, que es lo que dice. La verdadera es <b>(D)</b>.</p>"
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
  "ex": "<p>Triangulo la matriz ampliada: <span class=\"tex\">F_2+3F_1\\to F_2</span> y <span class=\"tex\">F_3-3F_1\\to F_3</span> dan <span class=\"tex\">\\left(\\begin{array}{cccc|c}1&amp;1&amp;3&amp;-2&amp;3\\\\0&amp;3&amp;12&amp;-9&amp;6\\\\0&amp;-2&amp;-4&amp;2&amp;-7\\end{array}\\right)</span>, y con <span class=\"tex\">F_3+\\frac23F_2\\to F_3</span>:</p>\n<div class=\"tex\">\\begin{cases}x_1+x_2+3x_3-2x_4=3\\\\3x_2+12x_3-9x_4=6\\\\4x_3-4x_4=-3\\end{cases}</div>\n<p>Hay 4 incógnitas y 3 pivotes: una variable libre, <span class=\"tex\">x_4</span>. Despejo hacia arriba: <span class=\"tex\">x_3=x_4-\\frac34</span>; <span class=\"tex\">x_2=2-4x_3+3x_4=5-x_4</span>; <span class=\"tex\">x_1=3-x_2-3x_3+2x_4=\\frac14</span>.</p>\n<p>Entonces <span class=\"tex\">(x_1;x_2;x_3;x_4)=\\left(\\frac14;\\,5-x_4;\\,-\\frac34+x_4;\\,x_4\\right)=\\left(\\frac14;5;-\\frac34;0\\right)+\\alpha\\,(0;-1;1;1)</span>, con <span class=\"tex\">\\alpha=x_4</span>. Es la opción <b>(D)</b>.</p>\n<p>(A) es sólo una dirección del homogéneo y (C) sólo una solución particular: ninguna describe todas las soluciones. (B) mezcla los papeles: usa <span class=\"tex\">(0;-1;1;1)</span> como solución particular, pero ese vector da <span class=\"tex\">0-1+3-2=0</span> en la 1ra ecuación y tendría que dar <span class=\"tex\">3</span>: es una dirección del homogéneo, no una solución del sistema.</p>"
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
  "ex": "<p>Como <span class=\"tex\">(b;a;a;-b)</span> es solución, reemplazo <span class=\"tex\">x_1=b,\\ x_2=a,\\ x_3=a,\\ x_4=-b</span> en las ecuaciones más simples.</p>\n<p>2da ecuación: <span class=\"tex\">5x_1+2x_4=5b-2b=3b=3\\Rightarrow b=1</span>. 1ra ecuación: <span class=\"tex\">-x_1+x_2+x_3+x_4=-b+a+a-b=2a-2b=2\\Rightarrow a=b+1=2</span>.</p>\n<p>Control con las otras: 3ra, <span class=\"tex\">-2b-4a+2a=-2-8+4=-6</span> ✓; 4ta, <span class=\"tex\">3b-a+3a-b=2a+2b=6</span> ✓. La solución es <span class=\"tex\">(1;2;2;-1)</span> y la opción es <b>(A)</b>: <span class=\"tex\">a=2,\\ b=1</span>.</p>\n<p>(B) <span class=\"tex\">a=b=0</span> da <span class=\"tex\">5x_1+2x_4=0\\neq3</span>. (C) <span class=\"tex\">a=b=2</span> da <span class=\"tex\">3b=6\\neq3</span>. (D) <span class=\"tex\">a=2,\\ b=-1</span> da <span class=\"tex\">3b=-3\\neq3</span>.</p>"
 }
]);

registerReveals('algebra', '9', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 11/12/2024 · tema 1 · ej. 6</span>Considerá las transformaciones lineales <span class=\"tex\">T_1</span> y <span class=\"tex\">T_2</span> cuyas matrices asociadas son: <span class=\"tex\">M_{T_1} = \\begin{pmatrix} 1 &amp; -3 \\\\ 2 &amp; 1 \\\\ 1 &amp; 1 \\end{pmatrix}</span> y <span class=\"tex\">M_{T_2} = \\begin{pmatrix} 2 &amp; -6 &amp; 3 \\\\ 1 &amp; 0 &amp; p \\end{pmatrix}</span> con <span class=\"tex\">p \\in \\mathbb{R}</span>. Indicá el valor de <span class=\"tex\">p</span> para que la transformación lineal <span class=\"tex\">T_2 \\circ T_1</span> no sea isomorfismo. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">-15</span>",
  "sol": "<p><span class=\"tex\">T_1:\\mathbb{R}^2\\to\\mathbb{R}^3</span> y <span class=\"tex\">T_2:\\mathbb{R}^3\\to\\mathbb{R}^2</span>, entonces <span class=\"tex\">T_2\\circ T_1:\\mathbb{R}^2\\to\\mathbb{R}^2</span> y su matriz es <span class=\"tex\">M_{T_2}\\cdot M_{T_1}</span> (la que se aplica primero va a la derecha):</p>\n<div class=\"tex\">\\begin{pmatrix}2&amp;-6&amp;3\\\\1&amp;0&amp;p\\end{pmatrix}\\begin{pmatrix}1&amp;-3\\\\2&amp;1\\\\1&amp;1\\end{pmatrix}=\\begin{pmatrix}2-12+3&amp;-6-6+3\\\\1+p&amp;-3+p\\end{pmatrix}=\\begin{pmatrix}-7&amp;-9\\\\p+1&amp;p-3\\end{pmatrix}.</div>\n<p>La composición va de <span class=\"tex\">\\mathbb{R}^2</span> a <span class=\"tex\">\\mathbb{R}^2</span>, y no es isomorfismo cuando su matriz no es inversible, o sea cuando el determinante es cero:</p>\n<div class=\"tex\">\\det=-7(p-3)-(-9)(p+1)=-7p+21+9p+9=2p+30=0\\ \\Rightarrow\\ p=-15.</div>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 21/02/2024 · tema 2 · ej. 6</span>Siendo <span class=\"tex\">T</span> la transformación lineal <span class=\"tex\">T:\\mathbb{R}^3\\to\\mathbb{R}^3</span> cuya fórmula es: <div class=\"tex\">T(x;y;z)=(-3x+2y+z;\\ y+2z;\\ -4x+y-z)</div> calculá el volumen de la imagen por <span class=\"tex\">T</span> del cubo unitario <span class=\"tex\">S</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">3</span>",
  "sol": "<p>El volumen de la imagen del cubo unitario (que tiene volumen 1) es <span class=\"tex\">|\\det(M_T)|</span>. La matriz tiene como filas los coeficientes de cada coordenada:</p>\n<div class=\"tex\">M_T=\\begin{pmatrix}-3&amp;2&amp;1\\\\0&amp;1&amp;2\\\\-4&amp;1&amp;-1\\end{pmatrix}.</div>\n<p>Desarrollo por la 1ra columna: <span class=\"tex\">\\det(M_T)=-3\\,(1\\cdot(-1)-2\\cdot1)-0+(-4)(2\\cdot2-1\\cdot1)=-3\\cdot(-3)+(-4)\\cdot3=9-12=-3.</span></p>\n<p>El determinante es <span class=\"tex\">-3</span> (el signo indica que invierte la orientación), y el volumen es el valor absoluto: <span class=\"tex\">\\boxed{3}</span>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 10/12/2025 · tema 2 · ej. 6</span>Considerá la transformación lineal <span class=\"tex\">g:\\mathbb{R}^3\\to\\mathbb{R}^3</span> cuya matriz asociada es <span class=\"tex\">M=\\begin{pmatrix}-k&amp;5&amp;1\\\\1&amp;2k-4&amp;1\\\\1&amp;5&amp;4\\end{pmatrix}</span>. Calculá el único valor de <span class=\"tex\">k\\in\\mathbb{N}</span> para el cual <span class=\"tex\">g</span> no resulta un isomorfismo. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">2</span>",
  "sol": "<p><span class=\"tex\">g:\\mathbb{R}^3\\to\\mathbb{R}^3</span> es isomorfismo si y sólo si <span class=\"tex\">\\det(M)\\neq0</span>. Busco los <span class=\"tex\">k</span> con <span class=\"tex\">\\det(M)=0</span> y después me quedo con los naturales.</p>\n<p>Por Sarrus, con <span class=\"tex\">M=\\begin{pmatrix}-k&amp;5&amp;1\\\\1&amp;2k-4&amp;1\\\\1&amp;5&amp;4\\end{pmatrix}</span>:</p>\n<div class=\"tex\">\\det(M)=\\big[-4k(2k-4)+5+5\\big]-\\big[(2k-4)-5k+20\\big]=-8k^2+16k+10-(-3k+16)=-8k^2+19k-6.</div>\n<p>Igualo a cero: <span class=\"tex\">8k^2-19k+6=0</span>, con <span class=\"tex\">\\Delta=361-192=169</span>, entonces <span class=\"tex\">k=\\dfrac{19\\pm13}{16}</span>, o sea <span class=\"tex\">k=2</span> o <span class=\"tex\">k=\\dfrac38</span>. El único natural es <span class=\"tex\">k=2</span>.</p>"
 }
]);

registerExercises('algebra', '9', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 21/02/2024 · tema 1 · ej. 6</span>Teniendo en cuenta que <span class=\"tex\">T:\\mathbb{R}^2\\to\\mathbb{R}^2</span> es una transformación lineal que resulta de componer un deslizamiento cortante de factor 2 en la dirección <span class=\"tex\">x</span>, seguido de una rotación en sentido antihorario de ángulo <span class=\"tex\">\\frac{\\pi}{6}</span>, elegí la opción que muestra el resultado de <span class=\"tex\">T(1;2)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\begin{pmatrix}\\frac{5}{2}\\sqrt{3}+1\\\\\\frac{5}{2}+\\sqrt{3}\\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix}\\frac{5}{2}\\sqrt{3}-1\\\\\\frac{5}{2}+\\sqrt{3}\\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix}\\frac{5}{2}\\sqrt{3}-1\\\\\\frac{5}{2}-\\sqrt{3}\\end{pmatrix}</span>",
   "<span class=\"tex\">\\begin{pmatrix}\\frac{5}{2}\\sqrt{3}-1\\\\-\\frac{5}{2}+\\sqrt{3}\\end{pmatrix}</span>"
  ],
  "c": 1,
  "ex": "<p>\"Deslizamiento seguido de rotación\" significa que primero se aplica el deslizamiento, entonces <span class=\"tex\">M_T=R\\cdot S</span> con <span class=\"tex\">S=\\begin{pmatrix}1&amp;2\\\\0&amp;1\\end{pmatrix}</span> y <span class=\"tex\">R=\\begin{pmatrix}\\frac{\\sqrt3}2&amp;-\\frac12\\\\ \\frac12&amp;\\frac{\\sqrt3}2\\end{pmatrix}</span> (ángulo <span class=\"tex\">\\frac\\pi6</span>).</p>\n<p>Aplico a <span class=\"tex\">(1;2)</span> en ese orden: <span class=\"tex\">S(1;2)=(1+2\\cdot2;\\,2)=(5;2)</span>, y luego</p>\n<div class=\"tex\">R(5;2)=\\left(\\frac{\\sqrt3}2\\cdot5-\\frac12\\cdot2;\\ \\frac12\\cdot5+\\frac{\\sqrt3}2\\cdot2\\right)=\\left(\\frac52\\sqrt3-1;\\ \\frac52+\\sqrt3\\right).</div>\n<p>Es la opción <b>(B)</b>. (A) tiene <span class=\"tex\">+1</span> en la primera coordenada (signo equivocado del término <span class=\"tex\">-\\frac12\\cdot2</span>); (C) y (D) tienen mal el signo de uno de los términos de la 2da coordenada, que debe ser <span class=\"tex\">\\frac52+\\sqrt3</span> (los dos términos salen positivos).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 10/07/2024 · tema 1 · ej. 6</span>Considerá <span class=\"tex\">T:\\mathbb{R}^2\\to\\mathbb{R}^3</span> una transformación lineal cuya expresión es: <span class=\"tex\">T(x,y)=\\left(\\frac{x-y}{2},2x,-\\frac{y}{2}\\right)</span> y sea el subespacio <span class=\"tex\">S=\\{X\\in\\mathbb{R}^3: x-z=0;\\ y=0\\}</span>. Indicá la única opción que muestra la preimagen de <span class=\"tex\">S</span> por <span class=\"tex\">T</span>, es decir, <span class=\"tex\">T^{-1}(S)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\langle(0,-2)\\rangle</span>",
   "<span class=\"tex\">\\langle(-2,-2)\\rangle</span>",
   "<span class=\"tex\">\\emptyset</span>",
   "<span class=\"tex\">\\langle(1,0,1)\\rangle</span>"
  ],
  "c": 0,
  "ex": "<p>Escribo <span class=\"tex\">S</span> con generadores: de <span class=\"tex\">y=0</span> y <span class=\"tex\">x-z=0</span> resulta <span class=\"tex\">x=z</span>, entonces <span class=\"tex\">S=\\{(z;0;z)\\}=\\langle(1;0;1)\\rangle</span>.</p>\n<p>La preimagen son los <span class=\"tex\">(x;y)</span> con <span class=\"tex\">T(x;y)=a\\,(1;0;1)</span> para algún <span class=\"tex\">a</span>: <span class=\"tex\">\\frac{x-y}2=a</span>, <span class=\"tex\">2x=0</span>, <span class=\"tex\">-\\frac y2=a</span>. De la 2da, <span class=\"tex\">x=0</span>; de la 3ra, <span class=\"tex\">y=-2a</span>; la 1ra queda <span class=\"tex\">\\frac{0+2a}{2}=a</span>, que se cumple. Entonces <span class=\"tex\">T^{-1}(S)=\\{(0;-2a)\\}=\\langle(0;-2)\\rangle</span>: opción <b>(A)</b>.</p>\n<p>(B) <span class=\"tex\">\\langle(-2;-2)\\rangle</span> no sirve: <span class=\"tex\">T(-2;-2)=(0;-4;1)\\notin S</span>. (C) <span class=\"tex\">\\emptyset</span> es imposible: el <span class=\"tex\">(0;0)</span> siempre está en la preimagen porque <span class=\"tex\">T(0)=0\\in S</span>. (D) <span class=\"tex\">\\langle(1;0;1)\\rangle</span> está en <span class=\"tex\">\\mathbb{R}^3</span> y la preimagen es un subconjunto del dominio, <span class=\"tex\">\\mathbb{R}^2</span>.</p>"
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
  "ex": "<p>El núcleo sale de <span class=\"tex\">T(x_1;x_2;x_3;x_4)=(0;0;0)</span>:</p>\n<div class=\"tex\">\\begin{cases}x_1+x_2+2x_3+x_4=0\\\\x_1-2x_2+4x_4=0\\\\x_2-x_4=0\\end{cases}</div>\n<p>De la 3ra, <span class=\"tex\">x_2=x_4</span>. En la 2da, <span class=\"tex\">x_1=2x_2-4x_4=-2x_4</span>. En la 1ra, <span class=\"tex\">-2x_4+x_4+2x_3+x_4=2x_3=0</span>, o sea <span class=\"tex\">x_3=0</span>. Quedan <span class=\"tex\">(x_1;x_2;x_3;x_4)=x_4\\,(-2;1;0;1)</span>, con <span class=\"tex\">x_4</span> libre: <span class=\"tex\">\\operatorname{Nu}(T)=\\langle(-2;1;0;1)\\rangle</span> (dimensión 1) y <span class=\"tex\">\\{(-2;1;0;1)\\}</span> es una base: <b>(D)</b>.</p>\n<p>(A) <span class=\"tex\">\\{(0;0;0;0)\\}</span> no puede ser una base (el vector nulo es linealmente dependiente), y además el núcleo no es trivial: con 4 incógnitas y 3 ecuaciones siempre hay una variable libre. (B) son vectores de <span class=\"tex\">\\mathbb{R}^3</span>, y el núcleo está en <span class=\"tex\">\\mathbb{R}^4</span>. (C) <span class=\"tex\">(1;1;0;-1)</span> no está en el núcleo: <span class=\"tex\">T(1;1;0;-1)=(1;-5;2)\\neq0</span>.</p>"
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
  "ex": "<p>Los tres vectores de la base de la imagen son linealmente independientes (<span class=\"tex\">\\det\\begin{pmatrix}1&amp;1&amp;-1\\\\-1&amp;1&amp;-1\\\\2&amp;1&amp;2\\end{pmatrix}=6\\neq0</span>), entonces la imagen es todo <span class=\"tex\">\\mathbb{R}^3</span>: la matriz de <span class=\"tex\">T</span> tiene que ser inversible. La fórmula más directa es <span class=\"tex\">T(x,y,z)=x\\,(1;-1;2)+y\\,(1;1;1)+z\\,(-1;-1;2)=(x+y-z;\\,-x+y-z;\\,2x+y+2z)</span>, que es la (B).</p>\n<p>Chequeo que ninguna otra tiene imagen <span class=\"tex\">\\mathbb{R}^3</span>, mirando las columnas de su matriz: en (A) la 1ra y la 3ra columna son iguales, <span class=\"tex\">(1;-1;2)</span>; en (C) la 3ra columna es combinación de las otras dos (<span class=\"tex\">-\\frac13c_1-\\frac43c_2</span>); en (D) también (<span class=\"tex\">c_3=3c_1-4c_2</span>). En los tres casos <span class=\"tex\">\\det=0</span>, la imagen tiene dimensión 2 como mucho y no puede tener esa base de 3 vectores.</p>\n<p>La correcta es <b>(B)</b>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 19/02/2025 · tema 1 · ej. 6</span>Considerá las transformaciones lineales <span class=\"tex\">T_1:\\mathbb{R}^3\\to\\mathbb{R}^2</span> y <span class=\"tex\">T_2:\\mathbb{R}^2\\to\\mathbb{R}^3</span> con <span class=\"tex\">T_1(x_1,x_2,x_3)=(x_1,x_1-2x_2)</span>; <span class=\"tex\">T_2(x_1,x_2)=(-x_1,0,x_1+x_2)</span>. Indicá la única afirmación correcta. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">T_1</span> es monomorfismo y <span class=\"tex\">T_2</span> epimorfismo.",
   "La dimensión del núcleo de <span class=\"tex\">T_1</span> es 2 y la dimensión del núcleo de <span class=\"tex\">T_2</span> es 0.",
   "<span class=\"tex\">T_1</span> es epimorfismo pero no isomorfismo.",
   "<span class=\"tex\">T_1</span> y <span class=\"tex\">T_2</span> tienen como núcleo un subespacio de igual dimensión."
  ],
  "c": 2,
  "ex": "<p><b><span class=\"tex\">T_1:\\mathbb{R}^3\\to\\mathbb{R}^2</span>.</b> Núcleo: <span class=\"tex\">x_1=0</span> y <span class=\"tex\">x_1-2x_2=0</span>, entonces <span class=\"tex\">x_1=x_2=0</span> y <span class=\"tex\">x_3</span> libre: <span class=\"tex\">\\operatorname{Nu}(T_1)=\\langle(0;0;1)\\rangle</span>, dimensión 1. Por el teorema de la dimensión, <span class=\"tex\">\\dim\\operatorname{Im}(T_1)=3-1=2=\\dim\\mathbb{R}^2</span>: es epimorfismo. No es monomorfismo (núcleo no nulo) ni isomorfismo.</p>\n<p><b><span class=\"tex\">T_2:\\mathbb{R}^2\\to\\mathbb{R}^3</span>.</b> Núcleo: <span class=\"tex\">-x_1=0</span> y <span class=\"tex\">x_1+x_2=0</span>, entonces <span class=\"tex\">x_1=x_2=0</span>: <span class=\"tex\">\\operatorname{Nu}(T_2)=\\{0\\}</span>, dimensión 0. Es monomorfismo, y como llega a <span class=\"tex\">\\mathbb{R}^3</span> desde <span class=\"tex\">\\mathbb{R}^2</span> no puede ser epimorfismo.</p>\n<p>La verdadera es <b>(C)</b>: <span class=\"tex\">T_1</span> es epimorfismo pero no isomorfismo. (A) es falsa: <span class=\"tex\">T_1</span> no es monomorfismo y <span class=\"tex\">T_2</span> no es epimorfismo. (B) es falsa: <span class=\"tex\">\\dim\\operatorname{Nu}(T_1)=1</span>, no 2. (D) es falsa: los núcleos tienen dimensión 1 y 0.</p>"
 }
]);

registerReveals('algebra', '10', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 21/02/2024 · tema 1 · ej. 7</span>Si <span class=\"tex\">z\\in\\mathbb{C}\\setminus\\{0\\}</span> que cumple que <span class=\"tex\">z^8-iz^7=0</span>, calculá <span class=\"tex\">z</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">i</span>",
  "sol": "<p>Saco factor común la potencia más baja: <span class=\"tex\">z^8-iz^7=z^7\\,(z-i)=0</span>.</p>\n<p>Un producto es cero si algún factor es cero: <span class=\"tex\">z^7=0</span> (o sea <span class=\"tex\">z=0</span>) o <span class=\"tex\">z-i=0</span>. Como el enunciado dice <span class=\"tex\">z\\neq0</span>, descarto el primero y queda <span class=\"tex\">z=i</span>. Verificación: <span class=\"tex\">i^8-i\\cdot i^7=1-i^8=1-1=0</span> ✓.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 10/07/2024 · tema 1 · ej. 7</span>De todos los <span class=\"tex\">z\\in\\mathbb{C}\\setminus0</span> solución de: <span class=\"tex\">\\overline{z}^4=z^2(-2-2i)|z|</span>. Calculá de manera exacta y escribí en su forma polar aquel que tenga el menor argumento. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">z=2\\sqrt{2}\\left(\\cos\\left(\\frac{\\pi}{8}\\right)+i\\operatorname{sen}\\left(\\frac{\\pi}{8}\\right)\\right)</span>",
  "sol": "<p>Escribo <span class=\"tex\">z=r\\,e^{i\\alpha}</span> con <span class=\"tex\">r&gt;0</span>. Los tres miembros en polar:</p>\n<p><span class=\"tex\">\\overline z^{\\,4}=r^4e^{-i4\\alpha}</span>; <span class=\"tex\">z^2=r^2e^{i2\\alpha}</span>; <span class=\"tex\">-2-2i</span> tiene módulo <span class=\"tex\">2\\sqrt2</span> y está en el 3er cuadrante con <span class=\"tex\">\\arctan1=\\frac\\pi4</span>, entonces su argumento es <span class=\"tex\">\\frac{5\\pi}4</span>. Luego <span class=\"tex\">z^2(-2-2i)|z|=r^3\\cdot2\\sqrt2\\,e^{i(2\\alpha+\\frac{5\\pi}4)}</span>.</p>\n<p><b>Módulos:</b> <span class=\"tex\">r^4=2\\sqrt2\\,r^3</span>. Como <span class=\"tex\">r\\neq0</span>, <span class=\"tex\">r=2\\sqrt2</span>.</p>\n<p><b>Argumentos</b> (iguales salvo múltiplos de <span class=\"tex\">2\\pi</span>): <span class=\"tex\">-4\\alpha=2\\alpha+\\frac{5\\pi}4+2k\\pi</span>, o sea <span class=\"tex\">-6\\alpha=\\frac{5\\pi}4+2k\\pi</span> y</p>\n<div class=\"tex\">\\alpha=-\\frac{5\\pi}{24}-\\frac{k\\pi}{3},\\qquad k\\in\\mathbb{Z}.</div>\n<p>Los valores distintos en una vuelta son <span class=\"tex\">\\frac{\\pi}{8}+j\\frac\\pi3</span> con <span class=\"tex\">j=0,\\dots,5</span> (por ejemplo <span class=\"tex\">k=-1</span> da <span class=\"tex\">-\\frac{5\\pi}{24}+\\frac{8\\pi}{24}=\\frac{3\\pi}{24}=\\frac\\pi8</span>). El menor argumento positivo es <span class=\"tex\">\\frac\\pi8</span>.</p>\n<p>Control: con <span class=\"tex\">\\alpha=\\frac\\pi8</span>, <span class=\"tex\">-4\\alpha=-\\frac\\pi2</span> y <span class=\"tex\">2\\alpha+\\frac{5\\pi}4=\\frac{3\\pi}2</span>; difieren en <span class=\"tex\">2\\pi</span> ✓.</p>\n<div class=\"tex\">z=2\\sqrt2\\left(\\cos\\frac\\pi8+i\\operatorname{sen}\\frac\\pi8\\right).</div>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 19/02/2025 · tema 1 · ej. 7</span>Si <span class=\"tex\">z\\in\\mathbb{C}\\setminus\\{0\\}</span> calculá de manera exacta el módulo de la parte imaginaria de las soluciones no reales de <span class=\"tex\">z^3=\\frac{-8-8i}{1+i}</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">\\sqrt{3}</span>",
  "sol": "<p>Simplifico el segundo miembro: <span class=\"tex\">\\dfrac{-8-8i}{1+i}=\\dfrac{-8(1+i)}{1+i}=-8</span>. Entonces <span class=\"tex\">z^3=-8</span>, o sea <span class=\"tex\">z^3+8=0</span>.</p>\n<p>Factorizo como suma de cubos: <span class=\"tex\">z^3+8=(z+2)(z^2-2z+4)</span>. Del primer factor <span class=\"tex\">z=-2</span> (real). Del segundo, por la fórmula resolvente: <span class=\"tex\">z=\\dfrac{2\\pm\\sqrt{4-16}}{2}=\\dfrac{2\\pm\\sqrt{-12}}{2}=1\\pm\\sqrt3\\,i</span>.</p>\n<p>(En polar: <span class=\"tex\">-8=8e^{i\\pi}</span>, las raíces son <span class=\"tex\">2e^{i\\pi/3}</span>, <span class=\"tex\">2e^{i\\pi}</span> y <span class=\"tex\">2e^{i5\\pi/3}</span>, que coinciden.)</p>\n<p>Las no reales son <span class=\"tex\">1+\\sqrt3\\,i</span> y <span class=\"tex\">1-\\sqrt3\\,i</span>, y el módulo de la parte imaginaria es <span class=\"tex\">\\sqrt3</span>.</p>"
 }
]);

registerExercises('algebra', '10', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 11/12/2024 · tema 1 · ej. 7</span>Si <span class=\"tex\">z = (2+3i)^6</span>, elegí la opción que corresponde a un número complejo que se ubique en el mismo cuadrante en que se encuentra <span class=\"tex\">z</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\cos\\left(\\frac{\\pi}{5}\\right)+i\\operatorname{sen}\\left(\\frac{\\pi}{5}\\right)</span>",
   "<span class=\"tex\">2e^{i\\frac{4\\pi}{3}}</span>",
   "<span class=\"tex\">-\\frac{\\sqrt{2}}{2}+i\\frac{\\sqrt{2}}{2}</span>",
   "<span class=\"tex\">1-\\sqrt{3}i</span>"
  ],
  "c": 3,
  "ex": "<p>Necesito el cuadrante de <span class=\"tex\">z=(2+3i)^6</span>. El argumento de <span class=\"tex\">2+3i</span> es <span class=\"tex\">\\alpha=\\arctan\\frac32\\approx0{,}98</span> rad (<span class=\"tex\">\\approx56{,}3^\\circ</span>, 1er cuadrante). Al elevar a la 6, el argumento se multiplica por 6: <span class=\"tex\">6\\alpha\\approx5{,}90</span> rad <span class=\"tex\">\\approx337{,}9^\\circ</span>. Está entre <span class=\"tex\">\\frac{3\\pi}2\\approx4{,}71</span> y <span class=\"tex\">2\\pi\\approx6{,}28</span>: <b>4to cuadrante</b> (en efecto <span class=\"tex\">z=2035-828i</span>, parte real positiva e imaginaria negativa).</p>\n<p>Ubico cada opción: (A) <span class=\"tex\">\\cos\\frac\\pi5+i\\operatorname{sen}\\frac\\pi5</span> tiene ángulo <span class=\"tex\">\\frac\\pi5</span>, 1er cuadrante. (B) <span class=\"tex\">2e^{i\\frac{4\\pi}3}</span> tiene ángulo entre <span class=\"tex\">\\pi</span> y <span class=\"tex\">\\frac{3\\pi}2</span>, 3er cuadrante. (C) <span class=\"tex\">-\\frac{\\sqrt2}2+i\\frac{\\sqrt2}2</span> tiene parte real negativa e imaginaria positiva, 2do cuadrante. (D) <span class=\"tex\">1-\\sqrt3i=2\\left(\\frac12-\\frac{\\sqrt3}2i\\right)=2\\left(\\cos\\frac{5\\pi}3+i\\operatorname{sen}\\frac{5\\pi}3\\right)</span> tiene argumento <span class=\"tex\">\\frac{5\\pi}3</span> (<span class=\"tex\">300^\\circ</span>), 4to cuadrante.</p>\n<p>Respuesta: <b>(D)</b>.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 6 · ej. 5</span><span class=\"tex\">S</span> es el conjunto solución de la ecuación <span class=\"tex\">\\dfrac{z^3+3}{i}=122i</span>. Elegí la única afirmación verdadera. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "El conjunto <span class=\"tex\">S</span> tiene cuatro elementos.",
   "La suma de todos los elementos de <span class=\"tex\">S</span> es 0.",
   "El conjunto <span class=\"tex\">S</span> no contiene números reales.",
   "Uno de los elementos de <span class=\"tex\">S</span> es un complejo imaginario puro."
  ],
  "c": 1,
  "ex": "<p>Despejo: <span class=\"tex\">\\frac{z^3+3}{i}=122i\\Rightarrow z^3+3=122i\\cdot i=-122\\Rightarrow z^3=-125</span>.</p>\n<p><span class=\"tex\">-125=125e^{i\\pi}</span>, entonces las 3 raíces cúbicas son <span class=\"tex\">5e^{i\\frac{\\pi+2k\\pi}{3}}</span>: para <span class=\"tex\">k=0</span>, <span class=\"tex\">5e^{i\\pi/3}=\\frac52+\\frac{5\\sqrt3}2i</span>; para <span class=\"tex\">k=1</span>, <span class=\"tex\">5e^{i\\pi}=-5</span>; para <span class=\"tex\">k=2</span>, <span class=\"tex\">5e^{i5\\pi/3}=\\frac52-\\frac{5\\sqrt3}2i</span>.</p>\n<p>Suma: <span class=\"tex\">\\frac52+\\frac52-5=0</span> (siempre que se suman todas las raíces <span class=\"tex\">n</span>-ésimas el resultado es 0), opción <b>(B)</b>.</p>\n<p>(A) es falsa: una ecuación de grado 3 tiene 3 soluciones, no 4. (C) es falsa: <span class=\"tex\">-5</span> es real. (D) es falsa: ninguna solución tiene parte real 0 (son <span class=\"tex\">-5</span> y <span class=\"tex\">\\frac52\\pm\\ldots</span>).</p>"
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
  "ex": "<p>Pongo <span class=\"tex\">z=a+bi</span> y <span class=\"tex\">\\overline z=a-bi</span> y despejo el denominador: <span class=\"tex\">z-4=15\\overline z+15i</span>, entonces</p>\n<div class=\"tex\">a+bi-4=15a-15bi+15i.</div>\n<p>Igualo partes reales: <span class=\"tex\">a-4=15a\\Rightarrow-14a=4\\Rightarrow a=-\\frac27</span>. Igualo partes imaginarias: <span class=\"tex\">b=-15b+15\\Rightarrow16b=15\\Rightarrow b=\\frac{15}{16}</span>.</p>\n<p>Entonces <span class=\"tex\">\\operatorname{Re}(z)=-\\frac27</span> e <span class=\"tex\">\\operatorname{Im}(z)=\\frac{15}{16}</span>: <b>(B)</b>.</p>\n<p>(A) tiene la parte real correcta pero <span class=\"tex\">\\frac{15}{14}</span> en la imaginaria: el coeficiente de <span class=\"tex\">b</span> es <span class=\"tex\">16</span> (la ecuación es <span class=\"tex\">b+15b=15</span>), no <span class=\"tex\">14</span>. (C) y (D) no cumplen la ecuación: con <span class=\"tex\">a=-\\frac87</span> o <span class=\"tex\">a=\\frac{15}{14}</span> no se cumple <span class=\"tex\">a-4=15a</span>.</p>"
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
  "ex": "<p><span class=\"tex\">i\\,z^6\\overline z+64i=0\\iff z^6\\,\\overline z=-64</span> (saco <span class=\"tex\">i</span> de factor común y lo divido).</p>\n<p>Con <span class=\"tex\">z=re^{i\\theta}</span>: <span class=\"tex\">z^6\\overline z=r^6e^{i6\\theta}\\cdot re^{-i\\theta}=r^7e^{i5\\theta}</span> y <span class=\"tex\">-64=64e^{i\\pi}</span>. Igualo módulos: <span class=\"tex\">r^7=64</span> (un único <span class=\"tex\">r&gt;0</span>). Igualo argumentos: <span class=\"tex\">5\\theta=\\pi+2k\\pi</span>, o sea <span class=\"tex\">\\theta=\\frac{\\pi+2k\\pi}5</span> para <span class=\"tex\">k=0,1,2,3,4</span>:</p>\n<div class=\"tex\">\\theta\\in\\left\\{\\tfrac\\pi5,\\ \\tfrac{3\\pi}5,\\ \\pi,\\ \\tfrac{7\\pi}5,\\ \\tfrac{9\\pi}5\\right\\}.</div>\n<p>Son 5 soluciones en total. Los que cumplen <span class=\"tex\">\\frac\\pi2\\le\\theta\\le2\\pi</span> son todos menos <span class=\"tex\">\\frac\\pi5</span> (que es menor que <span class=\"tex\">\\frac\\pi2</span>): quedan 4. Es la opción <b>(D)</b>.</p>\n<p>(A) <span class=\"tex\">1</span> y (C) <span class=\"tex\">2</span> cuentan de menos; (B) <span class=\"tex\">6</span> es imposible, porque la ecuación tiene sólo 5 soluciones.</p>"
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
  "ex": "<p>Sólo se pide <span class=\"tex\">|w|</span>, así que saco el módulo de cada pedazo.</p>\n<p>Numerador: <span class=\"tex\">z_1+10i=-10+20i+10i=-10+30i</span>, y <span class=\"tex\">|-10+30i|=\\sqrt{100+900}=10\\sqrt{10}</span>.</p>\n<p>Denominador: <span class=\"tex\">|\\overline{z_3}|=|z_3|=\\sqrt{\\frac1{16}+\\frac3{16}}=\\frac12</span>; <span class=\"tex\">|i^9|=|i|^9=1</span>; <span class=\"tex\">|z_2|=\\left|10e^{\\frac{3\\pi}2i}\\right|=10</span>. El producto es <span class=\"tex\">\\frac12\\cdot1\\cdot10=5</span>.</p>\n<div class=\"tex\">|w|=\\frac{10\\sqrt{10}}{5}=2\\sqrt{10}.</div>\n<p>Es la opción <b>(A)</b>. (D) <span class=\"tex\">\\frac{\\sqrt{10}}2</span> es lo que daría con <span class=\"tex\">|\\overline{z_3}|=2</span>, pero ese módulo es <span class=\"tex\">\\frac12</span>. (B) <span class=\"tex\">\\sqrt{20}</span> y (C) <span class=\"tex\">\\sqrt5</span> tampoco coinciden con el cociente de módulos <span class=\"tex\">\\frac{10\\sqrt{10}}{5}</span>.</p>"
 }
]);

registerReveals('algebra', '11', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 11/12/2024 · tema 1 · ej. 8</span><span class=\"tex\">A(x) \\in \\mathbb{R}[x]</span> es un polinomio de grado mínimo que tiene como raíces a <span class=\"tex\">z_1</span>, <span class=\"tex\">z_2</span> y <span class=\"tex\">z_3</span>. Si <span class=\"tex\">(2+2i)\\cdot z_1 = -7-7i</span>; <span class=\"tex\">z_2 = (3-i)^2</span> y <span class=\"tex\">z_3 = -10</span> es raíz doble, calculá el valor exacto de la suma de todas las raíces distintas de <span class=\"tex\">A(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">\\frac{5}{2}</span>",
  "sol": "<p>Hallo cada raíz.</p>\n<p>De <span class=\"tex\">(2+2i)z_1=-7-7i</span>: <span class=\"tex\">z_1=\\dfrac{-7(1+i)}{2(1+i)}=-\\dfrac72</span>. De <span class=\"tex\">z_2=(3-i)^2=9-6i+i^2=8-6i</span>. Como <span class=\"tex\">A</span> tiene coeficientes reales, también es raíz <span class=\"tex\">\\overline{z_2}=8+6i</span>. Y <span class=\"tex\">z_3=-10</span> es raíz doble (real: no pide conjugada).</p>\n<p>Entonces las raíces distintas son <span class=\"tex\">-\\frac72,\\ 8-6i,\\ 8+6i,\\ -10</span> (el <span class=\"tex\">-10</span> se cuenta una sola vez porque piden las distintas; el grado mínimo es 5). La suma:</p>\n<div class=\"tex\">-\\frac72+(8-6i)+(8+6i)-10=-\\frac72+16-10=\\frac52.</div>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 16/07/2025 · tema 1 · ej. 8</span>Considerá el polinomio <span class=\"tex\">A(x)=x^5+7x^3-64x^2+k</span>, del cual se sabe que <span class=\"tex\">A(\\sqrt{7}\\,i)=0</span>. Calculá el valor exacto de la suma de todas las raíces de <span class=\"tex\">A(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "ans": "<span class=\"tex\">0</span>",
  "sol": "<p>Primero el parámetro: <span class=\"tex\">A(\\sqrt7i)=0</span>. Calculo <span class=\"tex\">(\\sqrt7i)^5=49\\sqrt7\\,i</span>, <span class=\"tex\">7(\\sqrt7i)^3=7\\cdot(-7\\sqrt7\\,i)=-49\\sqrt7\\,i</span> (se cancelan con el anterior) y <span class=\"tex\">-64(\\sqrt7i)^2=448</span>. Entonces <span class=\"tex\">448+k=0</span>, <span class=\"tex\">k=-448</span>.</p>\n<p>Como <span class=\"tex\">A</span> es real, <span class=\"tex\">-\\sqrt7i</span> también es raíz y <span class=\"tex\">(x-\\sqrt7i)(x+\\sqrt7i)=x^2+7</span>. Divido y queda <span class=\"tex\">A(x)=(x^2+7)(x^3-64)</span> (se verifica desarrollando: <span class=\"tex\">x^5-64x^2+7x^3-448</span>). Las raíces de <span class=\"tex\">x^3-64</span> son las cúbicas de <span class=\"tex\">64</span>: <span class=\"tex\">4</span>, <span class=\"tex\">-2+2\\sqrt3i</span> y <span class=\"tex\">-2-2\\sqrt3i</span>.</p>\n<p>Las 5 raíces son <span class=\"tex\">\\sqrt7i,\\ -\\sqrt7i,\\ 4,\\ -2+2\\sqrt3i,\\ -2-2\\sqrt3i</span>. Suma:</p>\n<div class=\"tex\">0+4+(-2+2\\sqrt3i)+(-2-2\\sqrt3i)=0.</div>\n<p>Atajo: el polinomio no tiene término de grado 4, entonces la suma de las raíces es <span class=\"tex\">-\\frac{0}{1}=0</span>.</p>"
 }
]);

registerExercises('algebra', '11', [
 {
  "st": "<span class=\"q-origen\">Examen real · final del 10/07/2024 · tema 1 · ej. 8</span>Considerá el polinomio <span class=\"tex\">P(x)=x^5+5x^3-8x^2+k</span>, <span class=\"tex\">\\sqrt{5}i</span> es raíz de <span class=\"tex\">P(x)</span>. Indicá la única opción que muestra la expresión factorizada en <span class=\"tex\">\\mathbb{C}[x]</span> de <span class=\"tex\">P(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">P(x)=\\left(x-\\sqrt{5}i\\right)\\left(x+\\sqrt{5}i\\right)(x^3-8)</span>",
   "<span class=\"tex\">P(x)=(x-2)\\left(x+\\sqrt{5}i\\right)\\left(x-\\sqrt{5}i\\right)\\left(x+1+\\sqrt{3}i\\right)\\left(x+1-\\sqrt{3}i\\right)</span>",
   "<span class=\"tex\">P(x)=(x-2)\\left(x+\\sqrt{5}i\\right)\\left(x-\\sqrt{5}i\\right)\\left(x-1+\\sqrt{3}i\\right)\\left(x-1-\\sqrt{3}i\\right)</span>",
   "<span class=\"tex\">P(x)=\\left(x+\\sqrt{5}i\\right)\\left(x-\\sqrt{5}i\\right)(x-2)(x^2+2x+4)</span>"
  ],
  "c": 1,
  "ex": "<p>Primero hallo <span class=\"tex\">k</span>: <span class=\"tex\">P(\\sqrt5i)=(\\sqrt5i)^5+5(\\sqrt5i)^3-8(\\sqrt5i)^2+k</span>. Calculo: <span class=\"tex\">(\\sqrt5i)^5=25\\sqrt5\\,i</span>, <span class=\"tex\">5(\\sqrt5i)^3=-25\\sqrt5\\,i</span> (se cancelan) y <span class=\"tex\">-8(\\sqrt5i)^2=40</span>. Entonces <span class=\"tex\">40+k=0</span> y <span class=\"tex\">k=-40</span>.</p>\n<p>Como <span class=\"tex\">P</span> es real, también es raíz <span class=\"tex\">-\\sqrt5i</span>, y <span class=\"tex\">(x-\\sqrt5i)(x+\\sqrt5i)=x^2+5</span>. Divido: <span class=\"tex\">P(x)=x^5+5x^3-8x^2-40=(x^2+5)(x^3-8)</span>.</p>\n<p>Falta factorizar <span class=\"tex\">x^3-8</span> en <span class=\"tex\">\\mathbb{C}</span>: sus raíces son las cúbicas de <span class=\"tex\">8</span>, <span class=\"tex\">2e^{i\\frac{2k\\pi}3}</span>: <span class=\"tex\">2</span>, <span class=\"tex\">-1+\\sqrt3i</span> y <span class=\"tex\">-1-\\sqrt3i</span>. Entonces <span class=\"tex\">P(x)=(x-2)(x+\\sqrt5i)(x-\\sqrt5i)(x+1-\\sqrt3i)(x+1+\\sqrt3i)</span>: es la opción <b>(B)</b>.</p>\n<p>(A) deja <span class=\"tex\">x^3-8</span> sin factorizar y en <span class=\"tex\">\\mathbb{C}[x]</span> hay que llegar a factores de grado 1. (C) usa las raíces <span class=\"tex\">1\\pm\\sqrt3i</span>, que no son raíces de <span class=\"tex\">x^3-8</span> (su cubo es <span class=\"tex\">-8</span>). (D) tiene bien las raíces pero deja el factor cuadrático <span class=\"tex\">x^2+2x+4</span> sin factorizar.</p>"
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
  "ex": "<p>Para que <span class=\"tex\">x=-5</span> sea raíz de <span class=\"tex\">P=(x^3+2x^2-55x-15a)(2x-30a)</span> tiene que anularse algún factor. Evalúo en <span class=\"tex\">-5</span>: primer factor <span class=\"tex\">-125+50+275-15a=200-15a</span>; segundo factor <span class=\"tex\">-10-30a</span>. Entonces <span class=\"tex\">P(-5)=(200-15a)(-10-30a)=0</span> da <span class=\"tex\">a=\\frac{40}3</span> o <span class=\"tex\">a=-\\frac13</span>.</p>\n<p><b><span class=\"tex\">a=-\\frac13</span>:</b> el primer factor vale <span class=\"tex\">205\\neq0</span> en <span class=\"tex\">-5</span> y el segundo, <span class=\"tex\">2x+10</span>, se anula una sola vez: <span class=\"tex\">-5</span> es raíz simple.</p>\n<p><b><span class=\"tex\">a=\\frac{40}3</span>:</b> el segundo factor (<span class=\"tex\">2x-400</span>) no se anula en <span class=\"tex\">-5</span>, pero el primero es <span class=\"tex\">x^3+2x^2-55x-200=(x+5)^2(x-8)</span> (con Ruffini: <span class=\"tex\">-5</span> es raíz, el cociente <span class=\"tex\">x^2-3x-40</span> vuelve a anularse en <span class=\"tex\">-5</span>). Entonces <span class=\"tex\">-5</span> es raíz doble: es múltiple.</p>\n<p>Respuesta: <b>(C)</b> <span class=\"tex\">\\frac{40}3</span>. (A) <span class=\"tex\">-\\frac13</span> da raíz simple. (B) <span class=\"tex\">-\\frac16</span> y (D) <span class=\"tex\">\\frac16</span> ni siquiera hacen que <span class=\"tex\">-5</span> sea raíz (con ellos <span class=\"tex\">P(-5)\\neq0</span>).</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 12/06/2024 · tema 4 · ej. 7</span>Considerá el polinomio <span class=\"tex\">P(x)=mx^4-5x^3+8n</span>, con <span class=\"tex\">n,m\\in\\mathbb{R}</span>. Indicá los valores de <span class=\"tex\">n</span> y <span class=\"tex\">m</span> de modo tal que <span class=\"tex\">P</span> tenga resto 5 al dividirlo por el polinomio <span class=\"tex\">(x+1)</span> y resto 20 al dividirlo por <span class=\"tex\">(x-2)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">m=\\frac{1}{2}</span> y <span class=\"tex\">n=-4</span>",
   "<span class=\"tex\">m=-4</span> y <span class=\"tex\">n=-\\frac{1}{2}</span>",
   "<span class=\"tex\">m=4</span> y <span class=\"tex\">n=-\\frac{1}{2}</span>",
   "<span class=\"tex\">m=-\\frac{1}{2}</span> y <span class=\"tex\">n=4</span>"
  ],
  "c": 2,
  "ex": "<p>Por el teorema del resto, \"resto 5 al dividir por <span class=\"tex\">(x+1)</span>\" es <span class=\"tex\">P(-1)=5</span> y \"resto 20 al dividir por <span class=\"tex\">(x-2)</span>\" es <span class=\"tex\">P(2)=20</span>.</p>\n<div class=\"tex\">P(-1)=m+5+8n=5\\Rightarrow m+8n=0,\\qquad P(2)=16m-40+8n=20\\Rightarrow16m+8n=60.</div>\n<p>Resto la primera de la segunda: <span class=\"tex\">15m=60</span>, <span class=\"tex\">m=4</span>. Entonces <span class=\"tex\">8n=-4</span> y <span class=\"tex\">n=-\\frac12</span>.</p>\n<p>Es la opción <b>(C)</b>: <span class=\"tex\">m=4,\\ n=-\\frac12</span>. Las otras no cumplen <span class=\"tex\">m+8n=0</span>: (A) da <span class=\"tex\">\\frac12-32\\neq0</span>; (B) da <span class=\"tex\">-4-4=-8\\neq0</span>; (D) da <span class=\"tex\">-\\frac12+32\\neq0</span>.</p>"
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
  "ex": "<p>Es un bicuadrado: con <span class=\"tex\">u=x^2</span>, <span class=\"tex\">u^2-19u+48=0</span>, <span class=\"tex\">u=\\frac{19\\pm\\sqrt{361-192}}2=\\frac{19\\pm13}2</span>, o sea <span class=\"tex\">u=16</span> o <span class=\"tex\">u=3</span>. Entonces <span class=\"tex\">x=\\pm4</span> o <span class=\"tex\">x=\\pm\\sqrt3</span>. (Con Gauss: <span class=\"tex\">4</span> es raíz, <span class=\"tex\">P(4)=256-304+48=0</span>, y también <span class=\"tex\">-4</span>; queda <span class=\"tex\">x^2-3</span>.)</p>\n<div class=\"tex\">P(x)=(x-4)(x+4)(x^2-3).</div>\n<p>Raíces: <span class=\"tex\">4,\\ -4</span> (racionales) y <span class=\"tex\">\\sqrt3,\\ -\\sqrt3</span> (irracionales). Es la opción <b>(C)</b>: sólo dos raíces no racionales.</p>\n<p>(A) es falsa porque <span class=\"tex\">\\pm\\sqrt3</span> son irracionales. (B) es falsa: las 4 raíces son reales. (D) es falsa: la suma es <span class=\"tex\">4-4+\\sqrt3-\\sqrt3=0</span>, no 6.</p>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · final del 19/02/2025 · tema 1 · ej. 8</span><span class=\"tex\">P(x)\\in\\mathbb{R}[x]</span> es un polinomio mónico de grado mínimo, <span class=\"tex\">z_1</span>, <span class=\"tex\">z_2</span> y <span class=\"tex\">z_3</span> son raíces de <span class=\"tex\">P(x)</span>. Si <span class=\"tex\">(5+5i)\\cdot z_1=-3-3i</span> y <span class=\"tex\">z_2=(4-i)^2</span>; <span class=\"tex\">z_3=-9</span> es raíz doble, indicá la única opción que muestra una posible expresión factorizada en <span class=\"tex\">\\mathbb{C}[x]</span> de <span class=\"tex\">P(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1.25 puntos)</span>",
  "opts": [
   "<span class=\"tex\">P(x)=\\left(x-\\frac{3}{5}\\right)(x-15+8i)(x-15-8i)(x-9)^2</span>",
   "<span class=\"tex\">P(x)=\\left(x+\\frac{3}{5}\\right)(x-15-8i)(x-4+i)^2(x+9)</span>",
   "<span class=\"tex\">P(x)=\\left(x+\\frac{3}{5}\\right)(x-15+8i)(x-15-8i)(x+9)^2</span>",
   "<span class=\"tex\">P(x)=\\left(x-\\frac{3}{5}\\right)(x+15+8i)(x+15-8i)(x-9)^2</span>"
  ],
  "c": 2,
  "ex": "<p>Hallo las raíces: de <span class=\"tex\">(5+5i)z_1=-3-3i</span>, <span class=\"tex\">z_1=\\frac{-3(1+i)}{5(1+i)}=-\\frac35</span>. De <span class=\"tex\">z_2=(4-i)^2=16-8i+i^2=15-8i</span>. Como <span class=\"tex\">P</span> es real, también es raíz <span class=\"tex\">\\overline{z_2}=15+8i</span>. Y <span class=\"tex\">z_3=-9</span> es raíz doble.</p>\n<p>Grado mínimo: <span class=\"tex\">1+2+2=5</span>. Mónico: <span class=\"tex\">P(x)=\\left(x+\\frac35\\right)(x-15+8i)(x-15-8i)(x+9)^2</span>. (Cada factor es <span class=\"tex\">x</span> menos la raíz: la raíz <span class=\"tex\">-9</span> da <span class=\"tex\">x+9</span>.) Es la opción <b>(C)</b>.</p>\n<p>(A) y (D) tienen los factores reales con el signo equivocado: <span class=\"tex\">\\left(x-\\frac35\\right)</span> y <span class=\"tex\">(x-9)^2</span> corresponden a las raíces <span class=\"tex\">\\frac35</span> y <span class=\"tex\">9</span>; además (D) tiene las raíces complejas <span class=\"tex\">-15\\pm8i</span>. (B) tiene <span class=\"tex\">(x-4+i)^2</span>, que es la raíz doble <span class=\"tex\">4-i</span> (no era la raíz doble), y no tiene la pareja conjugada de <span class=\"tex\">15+8i</span>: no sería un polinomio real.</p>"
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
  "ex": "<p><span class=\"tex\">P</span> divisible por <span class=\"tex\">(x+5)</span> significa <span class=\"tex\">P(-5)=0</span>: <span class=\"tex\">625-375+50+a=0</span>, o sea <span class=\"tex\">300+a=0</span> y <span class=\"tex\">a=-300</span>.</p>\n<p>Divido <span class=\"tex\">P(x)=x^4+3x^3+2x^2+0x-300</span> por <span class=\"tex\">Q(x)=x^2-2x-12</span>:</p>\n<p><span class=\"tex\">x^2\\cdot Q=x^4-2x^3-12x^2</span>; resta: <span class=\"tex\">5x^3+14x^2+0x-300</span>. <span class=\"tex\">5x\\cdot Q=5x^3-10x^2-60x</span>; resta: <span class=\"tex\">24x^2+60x-300</span>. <span class=\"tex\">24\\cdot Q=24x^2-48x-288</span>; resta: <span class=\"tex\">108x-12</span>. Como <span class=\"tex\">108x-12</span> tiene grado menor que <span class=\"tex\">Q</span>, es el resto: el cociente es <span class=\"tex\">x^2+5x+24</span> y</p>\n<div class=\"tex\">R(x)=108x-12.</div>\n<p>Opción <b>(D)</b>. (A) <span class=\"tex\">0</span> diría que <span class=\"tex\">Q</span> divide a <span class=\"tex\">P</span>, y no es así. (B) <span class=\"tex\">-6x+456</span> tiene la forma de un resto pero no sale de esta división. (C) <span class=\"tex\">-300</span> es <span class=\"tex\">P(0)</span>, el resto de dividir por <span class=\"tex\">x</span>, no por <span class=\"tex\">Q</span>.</p>"
 }
]);

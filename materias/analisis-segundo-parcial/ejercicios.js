registerReveals('analisis-segundo-parcial', '2', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 3 · ej. 2</span>Calcular <span class=\"tex\">\\int\\dfrac{5x+1}{x^2-x-12}\\,dx</span> .......... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">2\\ln|x+3|+3\\ln|x-4|+C</span>",
  "sol": "<b>Paso 1.</b> Factorizar el denominador: <span class=\"tex\">x^2-x-12=(x+3)(x-4)</span> (sus raíces son <span class=\"tex\">-3</span> y <span class=\"tex\">4</span>). El numerador tiene grado 1 y el denominador grado 2, así que se puede descomponer directamente.\n<b>Paso 2.</b> Plantear <span class=\"tex\">\\dfrac{5x+1}{(x+3)(x-4)}=\\dfrac{A}{x+3}+\\dfrac{B}{x-4}</span> y multiplicar por el denominador: <span class=\"tex\">5x+1=A(x-4)+B(x+3)</span>.\n<b>Paso 3.</b> Reemplazar <span class=\"tex\">x</span> por cada raíz para que desaparezca una incógnita. Con <span class=\"tex\">x=4</span>: <span class=\"tex\">21=7B</span>, entonces <span class=\"tex\">B=3</span>. Con <span class=\"tex\">x=-3</span>: <span class=\"tex\">-14=-7A</span>, entonces <span class=\"tex\">A=2</span>. Control: <span class=\"tex\">A+B</span> debe dar el coeficiente de <span class=\"tex\">x</span> del numerador, <span class=\"tex\">2+3=5</span>.\n<b>Paso 4.</b> Integrar cada fracción: <span class=\"tex\">\\int\\frac{2}{x+3}dx+\\int\\frac{3}{x-4}dx=2\\ln|x+3|+3\\ln|x-4|+C</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 10 · ej. 4</span>Calcular <span class=\"tex\">\\int\\dfrac{-x-11}{x^2+2x-3}\\,dx</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">-3\\ln|x-1|+2\\ln|x+3|+C</span>",
  "sol": "<b>Paso 1.</b> <span class=\"tex\">x^2+2x-3=(x+3)(x-1)</span>, con raíces <span class=\"tex\">-3</span> y <span class=\"tex\">1</span>.\n<b>Paso 2.</b> <span class=\"tex\">\\dfrac{-x-11}{(x-1)(x+3)}=\\dfrac{A}{x-1}+\\dfrac{B}{x+3}</span>, o sea <span class=\"tex\">-x-11=A(x+3)+B(x-1)</span>.\n<b>Paso 3.</b> Con <span class=\"tex\">x=1</span>: <span class=\"tex\">-12=4A</span>, entonces <span class=\"tex\">A=-3</span>. Con <span class=\"tex\">x=-3</span>: <span class=\"tex\">-8=-4B</span>, entonces <span class=\"tex\">B=2</span>. Control: <span class=\"tex\">A+B=-1</span>, que es el coeficiente de <span class=\"tex\">x</span> en <span class=\"tex\">-x-11</span>.\n<b>Paso 4.</b> <span class=\"tex\">\\int\\frac{-3}{x-1}dx+\\int\\frac{2}{x+3}dx=-3\\ln|x-1|+2\\ln|x+3|+C</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 9 · ej. 5</span>Calcular <span class=\"tex\">\\int\\dfrac{-x-11}{x^2+2x-3}\\,dx</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">-3\\ln|x-1|+2\\ln|x+3|+C</span>",
  "sol": "Es el mismo ejercicio que el del recuperatorio del 12/11/2024, tema 10. Se factoriza <span class=\"tex\">x^2+2x-3=(x-1)(x+3)</span> y se plantea <span class=\"tex\">\\frac{-x-11}{x^2+2x-3}=\\frac{A}{x-1}+\\frac{B}{x+3}</span>, es decir <span class=\"tex\">-x-11=A(x+3)+B(x-1)</span>. Con <span class=\"tex\">x=1</span> queda <span class=\"tex\">-12=4A</span> y <span class=\"tex\">A=-3</span>; con <span class=\"tex\">x=-3</span> queda <span class=\"tex\">-8=-4B</span> y <span class=\"tex\">B=2</span>. Entonces la integral es <span class=\"tex\">\\int\\frac{-3}{x-1}dx+\\int\\frac{2}{x+3}dx=-3\\ln|x-1|+2\\ln|x+3|+C</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 2 · ej. 2</span>Calcular <span class=\"tex\">\\int\\dfrac{7}{x\\ln(x)}\\,dx</span> ........... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">7\\ln(|\\ln(x)|)+c</span>",
  "sol": "El integrando es <span class=\"tex\">\\frac{7}{x\\ln x}=7\\cdot\\frac{1}{\\ln x}\\cdot\\frac1x</span>: aparece <span class=\"tex\">\\ln x</span> y su derivada <span class=\"tex\">\\frac1x</span>. Sustitución: <span class=\"tex\">u=\\ln x</span>, <span class=\"tex\">du=\\frac1x\\,dx</span>. Queda <span class=\"tex\">\\int\\frac{7}{u}\\,du=7\\ln|u|+C</span> y, al volver a <span class=\"tex\">x</span>, <span class=\"tex\">7\\ln|\\ln x|+C</span>. Los módulos van porque <span class=\"tex\">\\ln x</span> puede ser negativo (para <span class=\"tex\">0&lt;x&lt;1</span>). Control: <span class=\"tex\">\\left(7\\ln|\\ln x|\\right)'=7\\cdot\\frac{1}{\\ln x}\\cdot\\frac1x</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 1 · ej. 2</span>Calcular <span class=\"tex\">\\int\\dfrac{3}{x\\ln(x)}\\,dx</span> ........... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">3\\ln(|\\ln(x)|)+c</span>",
  "sol": "Mismo ejercicio con constante 3. Sustitución <span class=\"tex\">u=\\ln x</span>, <span class=\"tex\">du=\\frac1x\\,dx</span>: <span class=\"tex\">\\int\\frac{3}{x\\ln x}dx=\\int\\frac3u\\,du=3\\ln|u|+C=3\\ln|\\ln x|+C</span>. Control: derivando <span class=\"tex\">3\\ln|\\ln x|</span> se obtiene <span class=\"tex\">3\\cdot\\frac1{\\ln x}\\cdot\\frac1x</span>, que es el integrando."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2025 · tema 1 · ej. 4a</span>Calcular la siguiente primitiva: <span class=\"tex\">\\int\\dfrac{\\ln^3(4x+1)}{4x+1}\\,dx=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{1}{16}\\ln^4(4x+1)+C</span>",
  "sol": "El integrando es <span class=\"tex\">\\ln^3(4x+1)\\cdot\\frac{1}{4x+1}</span> y <span class=\"tex\">\\frac{d}{dx}\\ln(4x+1)=\\frac{4}{4x+1}</span>: la derivada del logaritmo aparece salvo un factor 4. Con <span class=\"tex\">u=\\ln(4x+1)</span> es <span class=\"tex\">du=\\frac{4}{4x+1}dx</span>, o sea <span class=\"tex\">\\frac{dx}{4x+1}=\\frac{du}{4}</span>. Entonces <span class=\"tex\">\\int u^3\\cdot\\frac{du}{4}=\\frac14\\cdot\\frac{u^4}{4}+C=\\frac{1}{16}\\ln^4(4x+1)+C</span>. Control: <span class=\"tex\">\\left(\\frac{1}{16}\\ln^4(4x+1)\\right)'=\\frac{4}{16}\\ln^3(4x+1)\\cdot\\frac{4}{4x+1}=\\ln^3(4x+1)\\cdot\\frac{1}{4x+1}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2025 · tema 1 · ej. 4b</span>Calcular la siguiente primitiva: <span class=\"tex\">\\int\\dfrac{\\sqrt[3]{x}+x^3\\cdot\\ln(x)}{x}\\,dx=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">3x^{\\frac{1}{3}}+\\dfrac{x^3}{3}\\ln(x)-\\dfrac{1}{9}x^3+C</span>",
  "sol": "<b>Paso 1.</b> Repartir el denominador: <span class=\"tex\">\\dfrac{\\sqrt[3]{x}+x^3\\ln x}{x}=x^{1/3-1}+x^2\\ln x=x^{-2/3}+x^2\\ln x</span>. Son dos integrales.\n<b>Paso 2.</b> <span class=\"tex\">\\int x^{-2/3}dx=\\frac{x^{1/3}}{1/3}=3x^{1/3}</span>.\n<b>Paso 3.</b> <span class=\"tex\">\\int x^2\\ln x\\,dx</span> por partes: <span class=\"tex\">u=\\ln x</span> (porque al derivar se simplifica), <span class=\"tex\">du=\\frac1x\\,dx</span>; <span class=\"tex\">dv=x^2dx</span>, <span class=\"tex\">v=\\frac{x^3}{3}</span>. Queda <span class=\"tex\">\\frac{x^3}{3}\\ln x-\\int\\frac{x^3}{3}\\cdot\\frac1x\\,dx=\\frac{x^3}{3}\\ln x-\\frac13\\int x^2dx=\\frac{x^3}{3}\\ln x-\\frac{x^3}{9}</span>.\n<b>Paso 4.</b> Sumando: <span class=\"tex\">3x^{1/3}+\\frac{x^3}{3}\\ln x-\\frac19x^3+C</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 1 · ej. 5a</span>Calcular la siguiente primitiva: <span class=\"tex\">\\int\\dfrac{x}{x+14}\\,dx=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x+14-14\\ln(x+14)+C</span> o <span class=\"tex\">x-14\\ln(x+14)+C</span>",
  "sol": "El numerador y el denominador tienen el mismo grado, así que conviene sustituir para separar. Con <span class=\"tex\">u=x+14</span> es <span class=\"tex\">du=dx</span> y <span class=\"tex\">x=u-14</span>. Entonces <span class=\"tex\">\\int\\frac{x}{x+14}dx=\\int\\frac{u-14}{u}du=\\int\\left(1-\\frac{14}{u}\\right)du=u-14\\ln|u|+C=x+14-14\\ln|x+14|+C</span>. Como <span class=\"tex\">14</span> es una constante, se puede absorber en <span class=\"tex\">C</span> y la respuesta también se escribe <span class=\"tex\">x-14\\ln|x+14|+C</span> (la cátedra acepta las dos). Control: <span class=\"tex\">\\left(x-14\\ln|x+14|\\right)'=1-\\frac{14}{x+14}=\\frac{x}{x+14}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 1 · ej. 5b</span>Calcular la siguiente primitiva: <span class=\"tex\">\\int x\\cdot\\ln(4x)\\,dx=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{x^2}{2}\\cdot\\ln(4x)-\\dfrac{x^2}{4}+C</span>",
  "sol": "Producto de un polinomio por un logaritmo: partes con <span class=\"tex\">u=\\ln(4x)</span> y <span class=\"tex\">dv=x\\,dx</span>. Como <span class=\"tex\">\\frac{d}{dx}\\ln(4x)=\\frac{4}{4x}=\\frac1x</span>, es <span class=\"tex\">du=\\frac1x\\,dx</span>; y <span class=\"tex\">v=\\frac{x^2}{2}</span>. Entonces <span class=\"tex\">\\int x\\ln(4x)dx=\\frac{x^2}{2}\\ln(4x)-\\int\\frac{x^2}{2}\\cdot\\frac1x\\,dx=\\frac{x^2}{2}\\ln(4x)-\\frac12\\int x\\,dx=\\frac{x^2}{2}\\ln(4x)-\\frac{x^2}{4}+C</span>. Control: derivando, <span class=\"tex\">x\\ln(4x)+\\frac{x^2}{2}\\cdot\\frac1x-\\frac{x}{2}=x\\ln(4x)</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 4 · ej. 3a</span>Calcular la siguiente primitiva: <span class=\"tex\">\\int\\dfrac{x}{x^2+3}\\,dx=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{1}{2}\\ln(x^2+3)+C</span>",
  "sol": "En <span class=\"tex\">\\frac{x}{x^2+3}</span> el numerador es la derivada del denominador salvo un factor 2. Con <span class=\"tex\">u=x^2+3</span> es <span class=\"tex\">du=2x\\,dx</span>, o sea <span class=\"tex\">x\\,dx=\\frac{du}{2}</span>. Entonces <span class=\"tex\">\\int\\frac{x}{x^2+3}dx=\\frac12\\int\\frac{du}{u}=\\frac12\\ln|u|+C=\\frac12\\ln(x^2+3)+C</span> (no hace falta módulo porque <span class=\"tex\">x^2+3&gt;0</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 4 · ej. 3b</span>Calcular la siguiente primitiva: <span class=\"tex\">\\int x\\cdot\\cos(5x)\\,dx=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{1}{5}x\\operatorname{sen}(5x)+\\dfrac{1}{25}\\cos(5x)+C</span>",
  "sol": "Partes con <span class=\"tex\">u=x</span> (al derivar queda 1) y <span class=\"tex\">dv=\\cos(5x)\\,dx</span>. Entonces <span class=\"tex\">du=dx</span> y <span class=\"tex\">v=\\frac15\\operatorname{sen}(5x)</span>. Queda <span class=\"tex\">\\int x\\cos(5x)dx=\\frac{x}{5}\\operatorname{sen}(5x)-\\int\\frac15\\operatorname{sen}(5x)dx</span>. Como <span class=\"tex\">\\int\\operatorname{sen}(5x)dx=-\\frac15\\cos(5x)</span>, el segundo término es <span class=\"tex\">-\\frac15\\cdot\\left(-\\frac15\\cos(5x)\\right)=+\\frac{1}{25}\\cos(5x)</span>. Resultado: <span class=\"tex\">\\frac15x\\operatorname{sen}(5x)+\\frac1{25}\\cos(5x)+C</span>. Control: derivando, <span class=\"tex\">\\frac15\\operatorname{sen}(5x)+x\\cos(5x)-\\frac15\\operatorname{sen}(5x)=x\\cos(5x)</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 2 · ej. 5a</span>Calcular la siguiente primitiva: <span class=\"tex\">\\int x\\ln(8x)\\,dx=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{x^2}{2}\\cdot\\ln(8x)-\\dfrac{x^2}{4}+C</span>",
  "sol": "Mismo método que <span class=\"tex\">\\int x\\ln(4x)</span>. Partes con <span class=\"tex\">u=\\ln(8x)</span>, <span class=\"tex\">du=\\frac{8}{8x}dx=\\frac1x\\,dx</span>, y <span class=\"tex\">dv=x\\,dx</span>, <span class=\"tex\">v=\\frac{x^2}{2}</span>. Entonces <span class=\"tex\">\\int x\\ln(8x)dx=\\frac{x^2}{2}\\ln(8x)-\\int\\frac{x^2}{2}\\cdot\\frac1x\\,dx=\\frac{x^2}{2}\\ln(8x)-\\frac{x^2}{4}+C</span>. Observá que la constante dentro del logaritmo (4 u 8) no cambia el método ni la forma del resultado: sólo cambia el número que queda dentro de <span class=\"tex\">\\ln(kx)</span>, con <span class=\"tex\">k=8</span> en este tema."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 2 · ej. 5b</span>Calcular la siguiente primitiva: <span class=\"tex\">\\int\\dfrac{x}{x+15}\\,dx=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x+15-15\\ln(x+15)+C</span> o <span class=\"tex\">x-15\\ln(x+15)+C</span>",
  "sol": "Mismo ejercicio que <span class=\"tex\">\\int\\frac{x}{x+14}dx</span> con 15. Con <span class=\"tex\">u=x+15</span>: <span class=\"tex\">du=dx</span>, <span class=\"tex\">x=u-15</span>. <span class=\"tex\">\\int\\frac{x}{x+15}dx=\\int\\frac{u-15}{u}du=\\int\\left(1-\\frac{15}{u}\\right)du=u-15\\ln|u|+C=x+15-15\\ln|x+15|+C</span>, que es lo mismo que <span class=\"tex\">x-15\\ln|x+15|+C</span> (el <span class=\"tex\">15</span> se absorbe en la constante)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 10 · ej. 2a</span>Calcular la siguiente primitiva: <span class=\"tex\">\\displaystyle\\int\\dfrac{\\operatorname{tg}(x)}{\\cos^8(x)}\\,dx=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{1}{8}\\cos^{-8}(x)+C</span>",
  "sol": "Primero pasar todo a senos y cosenos: <span class=\"tex\">\\frac{\\tan x}{\\cos^8x}=\\frac{\\operatorname{sen}x}{\\cos x\\cdot\\cos^8x}=\\frac{\\operatorname{sen}x}{\\cos^9x}</span>. Aparece <span class=\"tex\">\\cos x</span> y, multiplicando, <span class=\"tex\">\\operatorname{sen}x</span> que es (salvo el signo) su derivada. Sustitución: <span class=\"tex\">u=\\cos x</span>, <span class=\"tex\">du=-\\operatorname{sen}x\\,dx</span>. Entonces <span class=\"tex\">\\int\\frac{\\operatorname{sen}x}{\\cos^9x}dx=-\\int u^{-9}du=-\\frac{u^{-8}}{-8}+C=\\frac18u^{-8}+C=\\frac18\\cos^{-8}(x)+C</span>. Control: <span class=\"tex\">\\left(\\frac18\\cos^{-8}x\\right)'=\\frac18\\cdot(-8)\\cos^{-9}x\\cdot(-\\operatorname{sen}x)=\\frac{\\operatorname{sen}x}{\\cos^9x}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 10 · ej. 2b</span>Calcular la siguiente primitiva: <span class=\"tex\">\\displaystyle\\int x^4\\cdot\\ln x\\,dx=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{x^5}{5}\\cdot\\ln(x)-\\dfrac{1}{25}x^5+C</span>",
  "sol": "Partes con <span class=\"tex\">u=\\ln x</span>, <span class=\"tex\">du=\\frac1x\\,dx</span> y <span class=\"tex\">dv=x^4dx</span>, <span class=\"tex\">v=\\frac{x^5}{5}</span>. Entonces <span class=\"tex\">\\int x^4\\ln x\\,dx=\\frac{x^5}{5}\\ln x-\\int\\frac{x^5}{5}\\cdot\\frac1x\\,dx=\\frac{x^5}{5}\\ln x-\\frac15\\int x^4dx=\\frac{x^5}{5}\\ln x-\\frac{x^5}{25}+C</span>. Control: derivando se obtiene <span class=\"tex\">x^4\\ln x+\\frac{x^5}{5}\\cdot\\frac1x-\\frac{x^4}{5}=x^4\\ln x</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 9 · ej. 1a</span>Calcular la siguiente primitiva: <span class=\"tex\">\\displaystyle\\int\\dfrac{\\operatorname{tg}(x)}{\\cos^8(x)}\\,dx=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{1}{8}\\cos^{-8}(x)+C</span>",
  "sol": "Es el mismo ejercicio que el del recuperatorio de noviembre de 2025, tema 10. <span class=\"tex\">\\frac{\\tan x}{\\cos^8x}=\\frac{\\operatorname{sen}x}{\\cos^9x}</span>; con <span class=\"tex\">u=\\cos x</span>, <span class=\"tex\">du=-\\operatorname{sen}x\\,dx</span> queda <span class=\"tex\">-\\int u^{-9}du=\\frac{1}{8}u^{-8}+C=\\frac18\\cos^{-8}(x)+C</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 9 · ej. 1b</span>Calcular la siguiente primitiva: <span class=\"tex\">\\displaystyle\\int x^4\\cdot\\ln x\\,dx=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{x^5}{5}\\cdot\\ln(x)-\\dfrac{1}{25}x^5+C</span>",
  "sol": "Mismo ejercicio que <span class=\"tex\">\\int x^4\\ln x\\,dx</span> del tema 10. Partes con <span class=\"tex\">u=\\ln x</span>, <span class=\"tex\">dv=x^4dx</span> (<span class=\"tex\">du=\\frac{dx}{x}</span>, <span class=\"tex\">v=\\frac{x^5}{5}</span>): <span class=\"tex\">\\frac{x^5}{5}\\ln x-\\int\\frac{x^4}{5}dx=\\frac{x^5}{5}\\ln x-\\frac{x^5}{25}+C</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 4 · ej. 6</span>Calcular <span class=\"tex\">\\int\\dfrac{\\sqrt{3x}-3x^4\\cos(x)}{x^3}\\,dx=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">-\\dfrac{2\\sqrt3}{3}x^{-\\frac32}-3x\\operatorname{sen}(x)-3\\cos(x)+C</span>",
  "sol": "<b>Paso 1.</b> Separar el numerador y simplificar: <span class=\"tex\">\\dfrac{\\sqrt{3x}-3x^4\\cos x}{x^3}=\\dfrac{\\sqrt3\\,x^{1/2}}{x^3}-3x\\cos x=\\sqrt3\\,x^{-5/2}-3x\\cos x</span>.\n<b>Paso 2.</b> Primera parte: <span class=\"tex\">\\sqrt3\\int x^{-5/2}dx=\\sqrt3\\cdot\\frac{x^{-3/2}}{-3/2}=-\\frac{2\\sqrt3}{3}x^{-3/2}</span>.\n<b>Paso 3.</b> Segunda parte, por partes: <span class=\"tex\">\\int x\\cos x\\,dx</span> con <span class=\"tex\">u=x</span>, <span class=\"tex\">dv=\\cos x\\,dx</span> (<span class=\"tex\">du=dx</span>, <span class=\"tex\">v=\\operatorname{sen}x</span>) da <span class=\"tex\">x\\operatorname{sen}x-\\int\\operatorname{sen}x\\,dx=x\\operatorname{sen}x+\\cos x</span>. Multiplicada por <span class=\"tex\">-3</span>: <span class=\"tex\">-3x\\operatorname{sen}x-3\\cos x</span>.\n<b>Paso 4.</b> Total: <span class=\"tex\">-\\frac{2\\sqrt3}{3}x^{-3/2}-3x\\operatorname{sen}x-3\\cos x+C</span>."
 }
]);

registerExercises('analisis-segundo-parcial', '2', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 1 · ej. 4</span>La integral <span class=\"tex\">\\displaystyle\\int\\left(\\sec(2x)\\tan(2x)\\right)dx</span> es igual a: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\dfrac{1}{2}\\csc(2x)+C</span>",
   "<span class=\"tex\">\\dfrac{1}{2}\\sec(2x)+C</span>",
   "<span class=\"tex\">\\dfrac{1}{2}\\cot(2x)+C</span>",
   "<span class=\"tex\">\\dfrac{1}{2}\\tan(2x)+C</span>"
  ],
  "c": 1,
  "ex": "La correcta es (B). Como <span class=\"tex\">\\sec(2x)\\tan(2x)=\\frac{1}{\\cos(2x)}\\cdot\\frac{\\operatorname{sen}(2x)}{\\cos(2x)}=\\frac{\\operatorname{sen}(2x)}{\\cos^2(2x)}</span>, se sustituye <span class=\"tex\">u=\\cos(2x)</span>, <span class=\"tex\">du=-2\\operatorname{sen}(2x)\\,dx</span>, o sea <span class=\"tex\">\\operatorname{sen}(2x)dx=-\\frac{du}{2}</span>. Queda <span class=\"tex\">-\\frac12\\int\\frac{du}{u^2}=\\frac12u^{-1}+C=\\frac{1}{2\\cos(2x)}+C=\\frac12\\sec(2x)+C</span>. Para descartar, derivá cada opción: (A) <span class=\"tex\">\\frac12\\csc(2x)</span> tiene derivada <span class=\"tex\">-\\csc(2x)\\cot(2x)</span>; (C) <span class=\"tex\">\\frac12\\cot(2x)</span> tiene derivada <span class=\"tex\">-\\csc^2(2x)</span>; (D) <span class=\"tex\">\\frac12\\tan(2x)</span> tiene derivada <span class=\"tex\">\\sec^2(2x)</span>. Sólo (B) deriva en <span class=\"tex\">\\sec(2x)\\tan(2x)</span>, porque <span class=\"tex\">\\left(\\frac12\\sec(2x)\\right)'=\\frac12\\sec(2x)\\tan(2x)\\cdot2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 2 · ej. 5</span>La integral <span class=\"tex\">\\int(\\sec(2x)\\tan(2x))\\,dx</span> es igual a: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\dfrac12\\cot(2x)+C</span>",
   "<span class=\"tex\">\\dfrac12\\tan(2x)+C</span>",
   "<span class=\"tex\">\\dfrac12\\csc(2x)+C</span>",
   "<span class=\"tex\">\\dfrac12\\sec(2x)+C</span>"
  ],
  "c": 3,
  "ex": "La correcta es (D). Es el mismo ejercicio con las opciones en otro orden. Con <span class=\"tex\">u=\\cos(2x)</span>: <span class=\"tex\">\\sec(2x)\\tan(2x)=\\frac{\\operatorname{sen}(2x)}{\\cos^2(2x)}</span> y <span class=\"tex\">\\operatorname{sen}(2x)\\,dx=-\\frac{du}2</span>, entonces <span class=\"tex\">-\\frac12\\int u^{-2}du=\\frac{1}{2u}+C=\\frac12\\sec(2x)+C</span>. Las otras no sirven porque sus derivadas no son <span class=\"tex\">\\sec(2x)\\tan(2x)</span>: (A) <span class=\"tex\">\\frac12\\cot(2x)</span> deriva en <span class=\"tex\">-\\csc^2(2x)</span>; (B) <span class=\"tex\">\\frac12\\tan(2x)</span> deriva en <span class=\"tex\">\\sec^2(2x)</span>; (C) <span class=\"tex\">\\frac12\\csc(2x)</span> deriva en <span class=\"tex\">-\\csc(2x)\\cot(2x)</span>."
 }
]);

registerReveals('analisis-segundo-parcial', '3', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 1 · ej. 1a</span>Sea <span class=\"tex\">f</span> una función con derivada continua que satisface <span class=\"tex\">f(5)=2</span> y <span class=\"tex\">\\displaystyle\\int_0^5 t\\cdot f(t)\\,dt=15</span>. Se quiere determinar el valor de <span class=\"tex\">A=\\displaystyle\\int_0^{125}f'\\!\\left(x^{\\frac{1}{3}}\\right)dx</span>. Escribir la integral <span class=\"tex\">A</span> en función de la variable <span class=\"tex\">y=x^{\\frac{1}{3}}</span> (cambio de variable): ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">3\\displaystyle\\int_0^5 f'(y)\\cdot y^2\\,dy</span>",
  "sol": "<b>Paso 1.</b> El cambio de variable es <span class=\"tex\">y=x^{1/3}</span>, o sea <span class=\"tex\">x=y^3</span> y <span class=\"tex\">dx=3y^2\\,dy</span>.\n<b>Paso 2.</b> Límites nuevos: si <span class=\"tex\">x=0</span>, <span class=\"tex\">y=0</span>; si <span class=\"tex\">x=125</span>, <span class=\"tex\">y=\\sqrt[3]{125}=5</span>.\n<b>Paso 3.</b> El integrando <span class=\"tex\">f'(x^{1/3})</span> pasa a <span class=\"tex\">f'(y)</span>. Entonces <span class=\"tex\">A=\\int_0^{5}f'(y)\\cdot3y^2\\,dy=3\\int_0^5f'(y)\\,y^2\\,dy</span>, que es lo que se pide."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 1 · ej. 1b</span>Sea <span class=\"tex\">f</span> una función con derivada continua que satisface <span class=\"tex\">f(5)=2</span> y <span class=\"tex\">\\displaystyle\\int_0^5 t\\cdot f(t)\\,dt=15</span>. Calcular <span class=\"tex\">A=\\displaystyle\\int_0^{125}f'\\!\\left(x^{\\frac{1}{3}}\\right)dx=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">A=60</span>",
  "sol": "Se parte de <span class=\"tex\">A=3\\int_0^5f'(y)\\,y^2\\,dy</span> (inciso anterior).\n<b>Partes:</b> <span class=\"tex\">u=y^2</span>, <span class=\"tex\">dv=f'(y)\\,dy</span>, entonces <span class=\"tex\">du=2y\\,dy</span> y <span class=\"tex\">v=f(y)</span>. Queda <span class=\"tex\">\\int_0^5y^2f'(y)\\,dy=\\Big[y^2f(y)\\Big]_0^5-\\int_0^52y\\,f(y)\\,dy</span>.\n<b>Evaluar:</b> <span class=\"tex\">\\big[y^2f(y)\\big]_0^5=25\\,f(5)-0=25\\cdot2=50</span>. Además <span class=\"tex\">\\int_0^52y\\,f(y)\\,dy=2\\int_0^5y\\,f(y)\\,dy=2\\cdot15=30</span> (es el dato <span class=\"tex\">\\int_0^5t\\,f(t)\\,dt=15</span> con otro nombre de variable).\nEntonces <span class=\"tex\">\\int_0^5y^2f'(y)\\,dy=50-30=20</span> y <span class=\"tex\">A=3\\cdot20=60</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 2 · ej. 1a</span>Sea <span class=\"tex\">f</span> una función con derivada continua que satisface <span class=\"tex\">f(5)=2</span> y <span class=\"tex\">\\int_0^5 t\\cdot f(t)\\,dt=5</span>. Se quiere determinar el valor de <span class=\"tex\">A=\\int_0^{125} f'(x^{\\frac13})\\,dx</span>. Escribir la integral <span class=\"tex\">A</span> en función de la variable <span class=\"tex\">y=x^{\\frac13}</span> (cambio de variable): ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">3\\int_0^5 f'(y)\\cdot y^2\\,dy</span>",
  "sol": "Cambio de variable <span class=\"tex\">y=x^{1/3}</span>: <span class=\"tex\">x=y^3</span>, <span class=\"tex\">dx=3y^2\\,dy</span>. Límites: <span class=\"tex\">x=0\\to y=0</span> y <span class=\"tex\">x=125\\to y=5</span>. Entonces <span class=\"tex\">A=\\int_0^5f'(y)\\cdot3y^2\\,dy=3\\int_0^5f'(y)\\,y^2\\,dy</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 2 · ej. 1b</span>Sea <span class=\"tex\">f</span> una función con derivada continua que satisface <span class=\"tex\">f(5)=2</span> y <span class=\"tex\">\\int_0^5 t\\cdot f(t)\\,dt=5</span>. Se quiere determinar el valor de <span class=\"tex\">A=\\int_0^{125} f'(x^{\\frac13})\\,dx</span>. Calcular <span class=\"tex\">A=\\int_0^{125} f'(x^{\\frac13})\\,dx=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">120</span>",
  "sol": "Se parte de <span class=\"tex\">A=3\\int_0^5f'(y)\\,y^2\\,dy</span>. Por partes con <span class=\"tex\">u=y^2</span>, <span class=\"tex\">dv=f'(y)\\,dy</span> (<span class=\"tex\">du=2y\\,dy</span>, <span class=\"tex\">v=f(y)</span>): <span class=\"tex\">\\int_0^5y^2f'(y)\\,dy=\\big[y^2f(y)\\big]_0^5-2\\int_0^5y\\,f(y)\\,dy=25\\cdot f(5)-2\\cdot5=50-10=40</span>, porque en este tema el dato es <span class=\"tex\">\\int_0^5t\\,f(t)\\,dt=5</span>. Entonces <span class=\"tex\">A=3\\cdot40=120</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 4 · ej. 2</span>Sea <span class=\"tex\">f:\\mathbb{R}\\to\\mathbb{R}</span> con derivada continua en <span class=\"tex\">\\mathbb{R}</span> y tal que <span class=\"tex\">\\int_{1/2}^{1}\\dfrac{f'(2x)}{x^2}\\,dx=10</span>. Calcular <span class=\"tex\">\\int_{1/2}^{1}\\dfrac{f(2x)}{x^3}\\,dx</span>, sabiendo que <span class=\"tex\">f(1)=16</span> y <span class=\"tex\">f(2)=12</span>. ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">36</span>",
  "sol": "<b>Idea.</b> Se quiere pasar de <span class=\"tex\">\\int\\frac{f(2x)}{x^3}dx</span> a la integral con <span class=\"tex\">f'</span> que da el enunciado, <span class=\"tex\">\\int\\frac{f'(2x)}{x^2}dx=10</span>. Eso se logra con partes, porque al derivar <span class=\"tex\">f(2x)</span> aparece <span class=\"tex\">f'(2x)</span>.\n<b>Partes:</b> <span class=\"tex\">u=f(2x)</span>, entonces <span class=\"tex\">du=2f'(2x)\\,dx</span> (regla de la cadena); <span class=\"tex\">dv=x^{-3}dx</span>, entonces <span class=\"tex\">v=-\\frac{1}{2x^2}</span>.\n<span class=\"tex\">\\displaystyle\\int_{1/2}^1\\frac{f(2x)}{x^3}dx=\\Big[-\\frac{f(2x)}{2x^2}\\Big]_{1/2}^1-\\int_{1/2}^1\\Big(-\\frac{1}{2x^2}\\Big)2f'(2x)\\,dx=\\Big[-\\frac{f(2x)}{2x^2}\\Big]_{1/2}^1+\\int_{1/2}^1\\frac{f'(2x)}{x^2}dx.</span>\n<b>Evaluar el corchete:</b> en <span class=\"tex\">x=1</span> vale <span class=\"tex\">-\\frac{f(2)}{2}=-6</span>; en <span class=\"tex\">x=\\frac12</span> vale <span class=\"tex\">-\\frac{f(1)}{2\\cdot\\frac14}=-2f(1)=-32</span>. El corchete es <span class=\"tex\">-6-(-32)=26</span>.\n<b>Total:</b> <span class=\"tex\">26+10=36</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 1 · ej. 1a</span>Determinar los valores de <span class=\"tex\">a</span> y <span class=\"tex\">b</span> reales para que se verifique: <span class=\"tex\">\\int_0^{\\pi}x^5\\operatorname{sen}(x)\\,dx=a+b\\cdot\\int_0^{\\pi}x^4\\cos(x)\\,dx</span>. <span class=\"tex\">a=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=\\pi^5</span>",
  "sol": "<b>Partes</b> en el lado izquierdo, con <span class=\"tex\">u=x^5</span> (se simplifica al derivar) y <span class=\"tex\">dv=\\operatorname{sen}x\\,dx</span>: <span class=\"tex\">du=5x^4dx</span>, <span class=\"tex\">v=-\\cos x</span>.\n<span class=\"tex\">\\displaystyle\\int_0^{\\pi}x^5\\operatorname{sen}x\\,dx=\\Big[-x^5\\cos x\\Big]_0^{\\pi}+5\\int_0^{\\pi}x^4\\cos x\\,dx.</span>\n<b>Evaluar:</b> <span class=\"tex\">-\\pi^5\\cos\\pi-\\big(-0^5\\cos0\\big)=-\\pi^5\\cdot(-1)-0=\\pi^5</span>.\nEntonces <span class=\"tex\">\\int_0^\\pi x^5\\operatorname{sen}x\\,dx=\\pi^5+5\\int_0^\\pi x^4\\cos x\\,dx</span>. Comparando con <span class=\"tex\">a+b\\int_0^\\pi x^4\\cos x\\,dx</span>: <span class=\"tex\">a=\\pi^5</span> (y <span class=\"tex\">b=5</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 1 · ej. 1b</span>Determinar los valores de <span class=\"tex\">a</span> y <span class=\"tex\">b</span> reales para que se verifique: <span class=\"tex\">\\int_0^{\\pi}x^5\\operatorname{sen}(x)\\,dx=a+b\\cdot\\int_0^{\\pi}x^4\\cos(x)\\,dx</span>. <span class=\"tex\">b=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">b=5</span>",
  "sol": "Se aplica partes una vez (<span class=\"tex\">u=x^5</span>, <span class=\"tex\">dv=\\operatorname{sen}x\\,dx</span>): <span class=\"tex\">\\int_0^\\pi x^5\\operatorname{sen}x\\,dx=\\big[-x^5\\cos x\\big]_0^\\pi+5\\int_0^\\pi x^4\\cos x\\,dx=\\pi^5+5\\int_0^\\pi x^4\\cos x\\,dx</span>. En la forma <span class=\"tex\">a+b\\int_0^\\pi x^4\\cos x\\,dx</span> el número que multiplica a la integral es el que salió de derivar <span class=\"tex\">x^5</span>: <span class=\"tex\">b=5</span> (y <span class=\"tex\">a=\\pi^5</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 2 · ej. 1a</span>Determinar los valores de <span class=\"tex\">a</span> y <span class=\"tex\">b</span> reales para que se verifique: <span class=\"tex\">\\int_0^{\\pi}x^5\\operatorname{sen}(x)\\,dx=b+a\\cdot\\int_0^{\\pi}x^4\\cos(x)\\,dx</span>. <span class=\"tex\">a=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=5</span>",
  "sol": "Es el mismo ejercicio con los nombres de las constantes cambiados: ahora la igualdad es <span class=\"tex\">\\int_0^\\pi x^5\\operatorname{sen}x\\,dx=b+a\\int_0^\\pi x^4\\cos x\\,dx</span>. Por partes (<span class=\"tex\">u=x^5</span>, <span class=\"tex\">dv=\\operatorname{sen}x\\,dx</span>) se obtiene <span class=\"tex\">\\pi^5+5\\int_0^\\pi x^4\\cos x\\,dx</span>. Ahora el que multiplica a la integral es <span class=\"tex\">a</span>: <span class=\"tex\">a=5</span> (y el término suelto es <span class=\"tex\">b=\\pi^5</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 2 · ej. 1b</span>Determinar los valores de <span class=\"tex\">a</span> y <span class=\"tex\">b</span> reales para que se verifique: <span class=\"tex\">\\int_0^{\\pi}x^5\\operatorname{sen}(x)\\,dx=b+a\\cdot\\int_0^{\\pi}x^4\\cos(x)\\,dx</span>. <span class=\"tex\">b=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">b=\\pi^5</span>",
  "sol": "Por partes con <span class=\"tex\">u=x^5</span> y <span class=\"tex\">dv=\\operatorname{sen}x\\,dx</span>: <span class=\"tex\">\\int_0^\\pi x^5\\operatorname{sen}x\\,dx=\\big[-x^5\\cos x\\big]_0^\\pi+5\\int_0^\\pi x^4\\cos x\\,dx</span>. El corchete vale <span class=\"tex\">-\\pi^5\\cos\\pi=\\pi^5</span>. Como en este tema la igualdad se escribe <span class=\"tex\">b+a\\int_0^\\pi x^4\\cos x\\,dx</span>, el término suelto es <span class=\"tex\">b=\\pi^5</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 4 · ej. 4</span>Si la integral <span class=\"tex\">\\int_0^8 f(x)\\,dx=21</span>, entonces la integral <span class=\"tex\">\\int_0^2 x^2f(x^3)\\,dx</span> vale: ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">7</span>",
  "sol": "<b>Sustitución:</b> <span class=\"tex\">u=x^3</span>, <span class=\"tex\">du=3x^2\\,dx</span>, o sea <span class=\"tex\">x^2\\,dx=\\frac{du}{3}</span>. El integrando <span class=\"tex\">x^2f(x^3)\\,dx</span> pasa a <span class=\"tex\">\\frac13f(u)\\,du</span>.\n<b>Límites:</b> <span class=\"tex\">x=0\\to u=0</span> y <span class=\"tex\">x=2\\to u=2^3=8</span>.\nEntonces <span class=\"tex\">\\int_0^2x^2f(x^3)\\,dx=\\frac13\\int_0^8f(u)\\,du=\\frac13\\cdot21=7</span>. (El nombre de la variable no importa: <span class=\"tex\">\\int_0^8f(u)\\,du=\\int_0^8f(x)\\,dx=21</span>.)"
 }
]);

registerExercises('analisis-segundo-parcial', '3', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 3 · ej. 5</span>Sea <span class=\"tex\">f</span> una función con derivada continua. La integral <span class=\"tex\">\\int_1^{e^2}\\dfrac{f'(\\ln(t))}{t}\\,dt</span> es igual a: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">f(e^2)-f(1)</span>",
   "<span class=\"tex\">f(2)-f(0)</span>",
   "<span class=\"tex\">\\dfrac{f(2)}{e^2}-f(0)</span>",
   "<span class=\"tex\">\\dfrac{f(2)}{e^2}</span>"
  ],
  "c": 1,
  "ex": "La correcta es (B). Con <span class=\"tex\">u=\\ln t</span> es <span class=\"tex\">du=\\frac1t\\,dt</span>, que es justo lo que acompaña a <span class=\"tex\">f'(\\ln t)</span>. Los límites cambian: <span class=\"tex\">t=1\\to u=\\ln1=0</span> y <span class=\"tex\">t=e^2\\to u=2</span>. Entonces <span class=\"tex\">\\int_1^{e^2}\\frac{f'(\\ln t)}{t}dt=\\int_0^2f'(u)\\,du=f(2)-f(0)</span> por Barrow (la primitiva de <span class=\"tex\">f'</span> es <span class=\"tex\">f</span>). La (A) <span class=\"tex\">f(e^2)-f(1)</span> es lo que daría <span class=\"tex\">\\int_1^{e^2}f'(t)\\,dt</span>, sin el logaritmo: no se aplicó el cambio de variable a los límites. Las (C) <span class=\"tex\">\\frac{f(2)}{e^2}-f(0)</span> y (D) <span class=\"tex\">\\frac{f(2)}{e^2}</span> sacan un <span class=\"tex\">\\frac1{e^2}</span> como si el <span class=\"tex\">\\frac1t</span> fuese una constante, pero <span class=\"tex\">\\frac1t</span> no es constante: se usa como <span class=\"tex\">du</span> y desaparece."
 }
]);

registerReveals('analisis-segundo-parcial', '4', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 3 · ej. 1a</span>Sea <span class=\"tex\">P(x)=3-7(x-1)+(x-1)^2</span> el polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x=1</span> de una función <span class=\"tex\">f</span>. Sea <span class=\"tex\">g(x)=2x+\\int_1^x t^2f(t)\\,dt</span>. Calcular <span class=\"tex\">g'(1)=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">5</span>",
  "sol": "<b>Paso 1.</b> Derivar <span class=\"tex\">g(x)=2x+\\int_1^xt^2f(t)\\,dt</span>. El primer término da <span class=\"tex\">2</span>. En el segundo, el integrando es <span class=\"tex\">t^2f(t)</span> y el límite variable es <span class=\"tex\">x</span> (con derivada 1): <span class=\"tex\">\\frac{d}{dx}\\int_1^xt^2f(t)\\,dt=x^2f(x)</span>. Entonces <span class=\"tex\">g'(x)=2+x^2f(x)</span>.\n<b>Paso 2.</b> Evaluar en <span class=\"tex\">x=1</span>: <span class=\"tex\">g'(1)=2+1^2\\cdot f(1)=2+f(1)</span>.\n<b>Paso 3.</b> El dato es <span class=\"tex\">P(x)=3-7(x-1)+(x-1)^2</span>, el polinomio de Taylor de <span class=\"tex\">f</span> en <span class=\"tex\">x=1</span>. El polinomio coincide con <span class=\"tex\">f</span> en el centro: <span class=\"tex\">f(1)=P(1)=3</span>.\nEntonces <span class=\"tex\">g'(1)=2+3=5</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 4 · ej. 1a</span>Considere la función <span class=\"tex\">h(x)=x\\int_0^x e^{t^2}\\,dt+9</span>. Calcular <span class=\"tex\">h''(x)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">2e^{x^2}(1+x^2)</span>",
  "sol": "<span class=\"tex\">h(x)=x\\int_0^xe^{t^2}dt+9</span> es un producto de <span class=\"tex\">x</span> por una integral, más una constante.\n<b>Primera derivada</b> (regla del producto, y teorema fundamental en el segundo factor): <span class=\"tex\">h'(x)=1\\cdot\\int_0^xe^{t^2}dt+x\\cdot e^{x^2}</span>.\n<b>Segunda derivada:</b> se deriva de nuevo cada término. El primero da <span class=\"tex\">e^{x^2}</span> (otra vez el teorema fundamental). El segundo es un producto: <span class=\"tex\">\\big(x\\,e^{x^2}\\big)'=e^{x^2}+x\\cdot e^{x^2}\\cdot2x=e^{x^2}+2x^2e^{x^2}</span>.\nSumando: <span class=\"tex\">h''(x)=e^{x^2}+e^{x^2}+2x^2e^{x^2}=2e^{x^2}(1+x^2)</span>.\n(Este mismo <span class=\"tex\">h</span> sirve en el inciso b para armar el polinomio de Taylor en <span class=\"tex\">x_0=0</span>: <span class=\"tex\">h(0)=9</span>, <span class=\"tex\">h'(0)=0</span> y <span class=\"tex\">h''(0)=2</span>.)"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 10 · ej. 2a</span>Sea <span class=\"tex\">f</span> infinitamente derivable de manera tal que <span class=\"tex\">P(x)=3x^2-4x+2</span> es el polinomio de Taylor de orden <span class=\"tex\">2</span> de <span class=\"tex\">f</span> alrededor de <span class=\"tex\">x=1</span>. Sea <span class=\"tex\">G(x)=\\ln(f(x))+\\int_1^{x^3}e^{t^2-1}\\,dt</span>. Calcular <span class=\"tex\">G'(x)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{f'(x)}{f(x)}+e^{x^6-1}\\cdot 3x^2</span>",
  "sol": "<span class=\"tex\">G(x)=\\ln\\big(f(x)\\big)+\\int_1^{x^3}e^{t^2-1}\\,dt</span>. Se deriva cada sumando por separado.\n<b>Primer término</b> (regla de la cadena): <span class=\"tex\">\\big(\\ln f(x)\\big)'=\\dfrac{f'(x)}{f(x)}</span>.\n<b>Segundo término</b> (teorema fundamental con límite superior <span class=\"tex\">x^3</span>): se evalúa el integrando en <span class=\"tex\">t=x^3</span>, es decir <span class=\"tex\">e^{(x^3)^2-1}=e^{x^6-1}</span>, y se multiplica por la derivada del límite, <span class=\"tex\">(x^3)'=3x^2</span>. El límite inferior 1 es constante y no aporta.\nEntonces <span class=\"tex\">G'(x)=\\dfrac{f'(x)}{f(x)}+e^{x^6-1}\\cdot3x^2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 10 · ej. 2b</span>Sea <span class=\"tex\">f</span> infinitamente derivable de manera tal que <span class=\"tex\">P(x)=3x^2-4x+2</span> es el polinomio de Taylor de orden <span class=\"tex\">2</span> de <span class=\"tex\">f</span> alrededor de <span class=\"tex\">x=1</span>. Sea <span class=\"tex\">G(x)=\\ln(f(x))+\\int_1^{x^3}e^{t^2-1}\\,dt</span>. Calcular <span class=\"tex\">G'(1)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">5</span>",
  "sol": "Se parte de <span class=\"tex\">G'(x)=\\dfrac{f'(x)}{f(x)}+3x^2e^{x^6-1}</span>. Para evaluar en <span class=\"tex\">x=1</span> hacen falta <span class=\"tex\">f(1)</span> y <span class=\"tex\">f'(1)</span>, que salen del polinomio de Taylor de <span class=\"tex\">f</span> en <span class=\"tex\">x=1</span>: <span class=\"tex\">P(x)=3x^2-4x+2</span>.\n<span class=\"tex\">f(1)=P(1)=3-4+2=1</span> y <span class=\"tex\">f'(1)=P'(1)</span>, con <span class=\"tex\">P'(x)=6x-4</span>, o sea <span class=\"tex\">f'(1)=2</span>.\nEntonces <span class=\"tex\">G'(1)=\\dfrac{2}{1}+3\\cdot1^2\\cdot e^{1-1}=2+3\\cdot e^{0}=2+3=5</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 9 · ej. 1a</span>Sea <span class=\"tex\">f</span> infinitamente derivable de manera tal que <span class=\"tex\">P(x)=3x^2-4x+2</span> es el polinomio de Taylor de orden <span class=\"tex\">2</span> de <span class=\"tex\">f</span> alrededor de <span class=\"tex\">x=1</span>. Sea <span class=\"tex\">G(x)=\\ln(f(x))+\\int_1^{x^3}e^{t^2-1}\\,dt</span>. Calcular <span class=\"tex\">G'(x)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{f'(x)}{f(x)}+e^{x^6-1}\\cdot 3x^2</span>",
  "sol": "Mismo ejercicio que el del recuperatorio del 12/11/2024, tema 10. Primer término por regla de la cadena: <span class=\"tex\">\\big(\\ln f(x)\\big)'=\\frac{f'(x)}{f(x)}</span>. Segundo término por el teorema fundamental con límite superior <span class=\"tex\">x^3</span>: <span class=\"tex\">e^{(x^3)^2-1}\\cdot(x^3)'=e^{x^6-1}\\cdot3x^2</span>. Entonces <span class=\"tex\">G'(x)=\\frac{f'(x)}{f(x)}+e^{x^6-1}\\cdot3x^2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 9 · ej. 1b</span>Sea <span class=\"tex\">f</span> infinitamente derivable de manera tal que <span class=\"tex\">P(x)=3x^2-4x+2</span> es el polinomio de Taylor de orden <span class=\"tex\">2</span> de <span class=\"tex\">f</span> alrededor de <span class=\"tex\">x=1</span>. Sea <span class=\"tex\">G(x)=\\ln(f(x))+\\int_1^{x^3}e^{t^2-1}\\,dt</span>. Calcular <span class=\"tex\">G'(1)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">5</span>",
  "sol": "Con <span class=\"tex\">G'(x)=\\frac{f'(x)}{f(x)}+3x^2e^{x^6-1}</span> y el polinomio <span class=\"tex\">P(x)=3x^2-4x+2</span> de <span class=\"tex\">f</span> en <span class=\"tex\">x=1</span>: <span class=\"tex\">f(1)=P(1)=1</span> y <span class=\"tex\">f'(1)=P'(1)=6-4=2</span>. Entonces <span class=\"tex\">G'(1)=\\frac21+3\\cdot e^{0}=2+3=5</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2025 · tema 1 · ej. 5</span>Sea la función <span class=\"tex\">G(x)=\\int_0^{x^3}\\operatorname{sen}(t^2)\\,dt</span>. Calcular <span class=\"tex\">G'(x)=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\operatorname{sen}(x^6)\\cdot 3x^2</span>",
  "sol": "<span class=\"tex\">G(x)=\\int_0^{x^3}\\operatorname{sen}(t^2)\\,dt</span>. El integrando es <span class=\"tex\">\\operatorname{sen}(t^2)</span> y el límite variable es <span class=\"tex\">x^3</span>, con derivada <span class=\"tex\">3x^2</span>. Se reemplaza <span class=\"tex\">t</span> por <span class=\"tex\">x^3</span>: <span class=\"tex\">\\operatorname{sen}\\big((x^3)^2\\big)=\\operatorname{sen}(x^6)</span>. Entonces <span class=\"tex\">G'(x)=\\operatorname{sen}(x^6)\\cdot3x^2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 1 · ej. 6</span>Sea <span class=\"tex\">F(x)=\\int_0^{\\sqrt{x}}e^{3t}\\,dt</span>. Calcular <span class=\"tex\">F'(x)=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{e^{3\\sqrt{x}}}{2\\sqrt{x}}</span>",
  "sol": "<span class=\"tex\">F(x)=\\int_0^{\\sqrt x}e^{3t}\\,dt</span>. El límite variable es <span class=\"tex\">\\sqrt x</span>, con derivada <span class=\"tex\">\\frac{1}{2\\sqrt x}</span>. Se reemplaza <span class=\"tex\">t=\\sqrt x</span> en el integrando: <span class=\"tex\">e^{3\\sqrt x}</span>. Entonces <span class=\"tex\">F'(x)=e^{3\\sqrt x}\\cdot\\dfrac{1}{2\\sqrt x}=\\dfrac{e^{3\\sqrt x}}{2\\sqrt x}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 2 · ej. 6</span>Sea <span class=\"tex\">F(x)=\\int_0^{\\sqrt{x}}e^{5t}\\,dt</span>. Calcular <span class=\"tex\">F'(x)=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{e^{5\\sqrt{x}}}{2\\sqrt{x}}</span>",
  "sol": "Mismo ejercicio con <span class=\"tex\">5</span> en vez de <span class=\"tex\">3</span>. <span class=\"tex\">F(x)=\\int_0^{\\sqrt x}e^{5t}\\,dt</span>; se evalúa el integrando en <span class=\"tex\">t=\\sqrt x</span>, que da <span class=\"tex\">e^{5\\sqrt x}</span>, y se multiplica por <span class=\"tex\">(\\sqrt x)'=\\frac{1}{2\\sqrt x}</span>. Entonces <span class=\"tex\">F'(x)=\\dfrac{e^{5\\sqrt x}}{2\\sqrt x}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 10 · ej. 3</span>Sea <span class=\"tex\">G(x)=\\displaystyle\\int_1^{\\sqrt{x}+5}e^{\\operatorname{sen}(t)}\\,dt</span>. Calcular <span class=\"tex\">G'(x)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">e^{\\operatorname{sen}(\\sqrt{x}+5)}\\cdot\\dfrac{1}{2\\sqrt{x}}</span>",
  "sol": "<span class=\"tex\">G(x)=\\int_1^{\\sqrt x+5}e^{\\operatorname{sen}t}\\,dt</span>. El límite variable es <span class=\"tex\">\\sqrt x+5</span>, con derivada <span class=\"tex\">\\frac{1}{2\\sqrt x}</span> (el <span class=\"tex\">5</span> se va al derivar). Se evalúa el integrando en ese límite: <span class=\"tex\">e^{\\operatorname{sen}(\\sqrt x+5)}</span>. El límite inferior <span class=\"tex\">1</span> es constante y no aparece. Entonces <span class=\"tex\">G'(x)=e^{\\operatorname{sen}(\\sqrt x+5)}\\cdot\\dfrac{1}{2\\sqrt x}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 9 · ej. 6</span>Sea <span class=\"tex\">G(x)=\\displaystyle\\int_1^{\\sqrt{x}+3}e^{\\operatorname{sen}(t)}\\,dt</span>. Calcular <span class=\"tex\">G'(x)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">e^{\\operatorname{sen}(\\sqrt{x}+3)}\\cdot\\dfrac{1}{2\\sqrt{x}}</span>",
  "sol": "Mismo ejercicio que el del tema 10, con <span class=\"tex\">+3</span> en vez de <span class=\"tex\">+5</span>. <span class=\"tex\">G(x)=\\int_1^{\\sqrt x+3}e^{\\operatorname{sen}t}\\,dt</span>; el límite variable <span class=\"tex\">\\sqrt x+3</span> tiene derivada <span class=\"tex\">\\frac{1}{2\\sqrt x}</span>. Entonces <span class=\"tex\">G'(x)=e^{\\operatorname{sen}(\\sqrt x+3)}\\cdot\\dfrac{1}{2\\sqrt x}</span>."
 }
]);

registerExercises('analisis-segundo-parcial', '4', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 2 · ej. 5</span>Sea <span class=\"tex\">F(x)=\\int_x^{x^2}e^{4-t^2}\\,dt</span>. Entonces <span class=\"tex\">F'(2)</span> es igual a: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">e</span>",
   "<span class=\"tex\">2e^{-12}</span>",
   "<span class=\"tex\">e^{-12}-1</span>",
   "<span class=\"tex\">4e^{-12}-1</span>",
   "<span class=\"tex\">0</span>",
   "<span class=\"tex\">4e^{4}-1</span>"
  ],
  "c": 3,
  "ex": "La correcta es (D). Los dos límites dependen de <span class=\"tex\">x</span>: el superior es <span class=\"tex\">x^2</span> y el inferior es <span class=\"tex\">x</span>. Por el teorema fundamental, <span class=\"tex\">F'(x)=e^{4-(x^2)^2}\\cdot(x^2)'-e^{4-x^2}\\cdot(x)'=2x\\,e^{4-x^4}-e^{4-x^2}</span>. En <span class=\"tex\">x=2</span>: <span class=\"tex\">2\\cdot2\\cdot e^{4-16}-e^{4-4}=4e^{-12}-1</span>. Las otras opciones: (C) <span class=\"tex\">e^{-12}-1</span> tiene bien el término del límite inferior pero olvida el factor <span class=\"tex\">(x^2)'=2x=4</span> del superior; (B) <span class=\"tex\">2e^{-12}</span> usa <span class=\"tex\">x^2</span> con derivada <span class=\"tex\">2</span> (en vez de <span class=\"tex\">2x</span>) y además no resta el término del límite inferior; (E) <span class=\"tex\">0</span> y (A) <span class=\"tex\">e</span> no salen de evaluar el integrando en <span class=\"tex\">t=4</span> (que da <span class=\"tex\">e^{-12}</span>) y en <span class=\"tex\">t=2</span> (que da <span class=\"tex\">e^0=1</span>); (F) <span class=\"tex\">4e^4-1</span> evalúa mal el exponente: en <span class=\"tex\">t=4</span> el integrando <span class=\"tex\">e^{4-t^2}</span> vale <span class=\"tex\">e^{4-16}</span>, no <span class=\"tex\">e^4</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 1 · ej. 5</span>Sea <span class=\"tex\">F(x)=\\int_x^{x^2}e^{4-t^2}\\,dt</span>. Entonces <span class=\"tex\">F'(2)</span> es igual a: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">e</span>",
   "<span class=\"tex\">2e^{-12}</span>",
   "<span class=\"tex\">e^{-12}-1</span>",
   "<span class=\"tex\">4e^{-12}-1</span>",
   "<span class=\"tex\">0</span>",
   "<span class=\"tex\">4e^{4}-1</span>"
  ],
  "c": 3,
  "ex": "La correcta es (D). Es el mismo ejercicio del otro tema, con las mismas opciones. <span class=\"tex\">F'(x)=e^{4-(x^2)^2}\\cdot2x-e^{4-x^2}\\cdot1</span> y <span class=\"tex\">F'(2)=e^{-12}\\cdot4-e^{0}=4e^{-12}-1</span>. (C) <span class=\"tex\">e^{-12}-1</span> se olvida de multiplicar por <span class=\"tex\">2x=4</span>; (B) <span class=\"tex\">2e^{-12}</span> deriva mal el límite superior y no resta el término del límite inferior; (A) <span class=\"tex\">e</span>, (E) <span class=\"tex\">0</span> y (F) <span class=\"tex\">4e^4-1</span> no salen de evaluar el integrando en los dos límites: en <span class=\"tex\">t=4</span> vale <span class=\"tex\">e^{-12}</span> y en <span class=\"tex\">t=2</span> vale <span class=\"tex\">e^{0}=1</span>."
 }
]);

registerReveals('analisis-segundo-parcial', '5', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 1 · ej. 3</span>Hallar <span class=\"tex\">a\\in\\mathbb{R}_{&gt;0}</span> para que el área encerrada entre el eje <span class=\"tex\">x</span>, el gráfico de la función <span class=\"tex\">f(x)=a\\cdot\\sqrt{x}</span> y la recta <span class=\"tex\">x=1</span> sea igual a <span class=\"tex\">10</span>. <span class=\"tex\">a=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">a=15</span>",
  "sol": "<span class=\"tex\">f(x)=a\\sqrt x</span> con <span class=\"tex\">a&gt;0</span> está sobre el eje <span class=\"tex\">x</span> entre <span class=\"tex\">0</span> y <span class=\"tex\">1</span>, así que el área es <span class=\"tex\">\\int_0^1a\\sqrt x\\,dx</span>.\n<b>Cálculo:</b> <span class=\"tex\">\\int_0^1a\\,x^{1/2}dx=a\\cdot\\dfrac{x^{3/2}}{3/2}\\Big|_0^1=a\\cdot\\dfrac23\\cdot(1-0)=\\dfrac{2a}{3}</span>.\n<b>Despejar:</b> <span class=\"tex\">\\dfrac{2a}{3}=10\\Rightarrow a=15</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 2 · ej. 3</span>Hallar <span class=\"tex\">a\\in\\mathbb{R}_{&gt;0}</span> para que el área encerrada entre el eje <span class=\"tex\">x</span>, el gráfico de la función <span class=\"tex\">f(x)=a\\cdot\\sqrt{x}</span> y la recta <span class=\"tex\">x=1</span> sea igual a <span class=\"tex\">4</span>. <span class=\"tex\">a=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">a=6</span>",
  "sol": "Mismo ejercicio con área <span class=\"tex\">4</span>. El área es <span class=\"tex\">\\int_0^1a\\sqrt x\\,dx=a\\cdot\\frac23\\,x^{3/2}\\Big|_0^1=\\frac{2a}{3}</span>. Igualando: <span class=\"tex\">\\frac{2a}{3}=4\\Rightarrow a=6</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 4 · ej. 5</span>Determinar el valor de <span class=\"tex\">a\\in\\left[0,\\dfrac{\\pi}{4}\\right]</span> sabiendo que el área encerrada por el gráfico de la función <span class=\"tex\">f(x)=\\cos(2x)</span>, el eje <span class=\"tex\">y</span>, el eje <span class=\"tex\">x</span> y la recta <span class=\"tex\">x=a</span> es <span class=\"tex\">\\dfrac{\\sqrt2}{4}</span>. <span class=\"tex\">a=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=\\dfrac{\\pi}{8}</span>",
  "sol": "Para <span class=\"tex\">x\\in[0,\\frac\\pi4]</span> es <span class=\"tex\">2x\\in[0,\\frac\\pi2]</span> y <span class=\"tex\">\\cos(2x)\\ge0</span>, entonces el área hasta <span class=\"tex\">x=a</span> es <span class=\"tex\">\\int_0^a\\cos(2x)\\,dx</span>.\n<b>Cálculo:</b> <span class=\"tex\">\\int_0^a\\cos(2x)\\,dx=\\frac12\\operatorname{sen}(2x)\\Big|_0^a=\\frac12\\operatorname{sen}(2a)</span>.\n<b>Despejar:</b> <span class=\"tex\">\\frac12\\operatorname{sen}(2a)=\\frac{\\sqrt2}{4}\\Rightarrow\\operatorname{sen}(2a)=\\frac{\\sqrt2}{2}</span>. Como <span class=\"tex\">2a\\in[0,\\frac\\pi2]</span> hay una sola solución, <span class=\"tex\">2a=\\frac\\pi4</span>, es decir <span class=\"tex\">a=\\frac\\pi8</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 10 · ej. 6</span>Hallar <span class=\"tex\">a\\in\\mathbb{R}_{&gt;0}</span> para que el área encerrada entre el eje x, el gráfico de la función <span class=\"tex\">f(x)=\\dfrac{3a}{\\sqrt{x^3}}</span> y las rectas <span class=\"tex\">x=1</span> y <span class=\"tex\">x=4</span> sea igual a <span class=\"tex\">21</span>. <span class=\"tex\">a=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">a=7</span>",
  "sol": "<span class=\"tex\">f(x)=\\dfrac{3a}{\\sqrt{x^3}}=3a\\,x^{-3/2}</span> es positiva en <span class=\"tex\">[1,4]</span> (porque <span class=\"tex\">a&gt;0</span>), así que el área es la integral.\n<b>Cálculo:</b> <span class=\"tex\">\\int_1^43a\\,x^{-3/2}dx=3a\\cdot\\dfrac{x^{-1/2}}{-1/2}\\Big|_1^4=-6a\\,x^{-1/2}\\Big|_1^4=-6a\\Big(\\dfrac12-1\\Big)=3a</span>.\n<b>Despejar:</b> <span class=\"tex\">3a=21\\Rightarrow a=7</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 9 · ej. 4</span>Hallar <span class=\"tex\">a\\in\\mathbb{R}_{&gt;0}</span> para que el área encerrada entre el eje x, el gráfico de la función <span class=\"tex\">f(x)=\\dfrac{3a}{\\sqrt{x^3}}</span> y las rectas <span class=\"tex\">x=1</span> y <span class=\"tex\">x=4</span> sea igual a <span class=\"tex\">21</span>. <span class=\"tex\">a=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">a=7</span>",
  "sol": "Es el mismo ejercicio que el del recuperatorio del 12/11/2024, tema 10. <span class=\"tex\">\\int_1^43a\\,x^{-3/2}dx=-6a\\,x^{-1/2}\\Big|_1^4=-6a\\left(\\frac12-1\\right)=3a</span>. Igualado a <span class=\"tex\">21</span>: <span class=\"tex\">a=7</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2025 · tema 1 · ej. 3</span>Hallar <span class=\"tex\">a&gt;0</span> de modo que el área de la región encerrada entre los gráficos de <span class=\"tex\">f(x)=a\\sqrt{x}</span> y <span class=\"tex\">g(x)=x^2-2x</span> para <span class=\"tex\">0\\leq x\\leq 1</span> sea <span class=\"tex\">\\dfrac{7}{3}</span>. <span class=\"tex\">a=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=\\dfrac{5}{2}</span>",
  "sol": "<b>Quién está arriba.</b> En <span class=\"tex\">[0,1]</span>: <span class=\"tex\">f(x)=a\\sqrt x\\ge0</span>, mientras que <span class=\"tex\">g(x)=x^2-2x=x(x-2)\\le0</span>. Entonces <span class=\"tex\">f</span> está arriba.\n<b>Área:</b> <span class=\"tex\">\\int_0^1\\big(a\\sqrt x-(x^2-2x)\\big)dx=\\Big[\\dfrac{2a}{3}x^{3/2}-\\dfrac{x^3}{3}+x^2\\Big]_0^1=\\dfrac{2a}{3}-\\dfrac13+1=\\dfrac{2a}{3}+\\dfrac23</span>.\n<b>Despejar:</b> <span class=\"tex\">\\dfrac{2a}{3}+\\dfrac23=\\dfrac73\\Rightarrow\\dfrac{2a}{3}=\\dfrac53\\Rightarrow a=\\dfrac52</span>."
 }
]);

registerExercises('analisis-segundo-parcial', '5', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 3 · ej. 3</span>Para determinar el área encerrada por los gráficos de las funciones <span class=\"tex\">f(x)=e^{5x}</span>, <span class=\"tex\">h(x)=e^{-20}</span> y <span class=\"tex\">g(x)=e^{-5x}</span> se debe calcular: <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\int_0^{20}(e^0-e^{-20})\\,dx</span>",
   "<span class=\"tex\">\\int_{-5}^{0}(e^{-5x}-e^{-20})\\,dx+\\int_0^5(e^{5x}-e^{-20})\\,dx</span>",
   "<span class=\"tex\">2\\int_0^4(e^{-5x}-e^{-20})\\,dx</span>",
   "<span class=\"tex\">\\int_{-4}^{4}(e^{5x}-e^{-20}-e^{-5x})\\,dx</span>"
  ],
  "c": 2,
  "ex": "La correcta es (C). Cortes: <span class=\"tex\">e^{5x}=e^{-20}\\iff x=-4</span>; <span class=\"tex\">e^{-5x}=e^{-20}\\iff x=4</span>; <span class=\"tex\">e^{5x}=e^{-5x}\\iff x=0</span>. La región cerrada es una especie de triángulo con base en <span class=\"tex\">y=e^{-20}</span>, de <span class=\"tex\">x=-4</span> a <span class=\"tex\">x=4</span>, y por arriba la <b>menor</b> de las dos curvas: en <span class=\"tex\">(-4,0)</span> es <span class=\"tex\">e^{5x}</span> (en <span class=\"tex\">x=-1</span>: <span class=\"tex\">e^{-5}&lt;e^{5}</span>) y en <span class=\"tex\">(0,4)</span> es <span class=\"tex\">e^{-5x}</span>. Entonces el área es <span class=\"tex\">\\int_{-4}^0(e^{5x}-e^{-20})dx+\\int_0^4(e^{-5x}-e^{-20})dx</span>. Con <span class=\"tex\">y=-x</span>, la primera integral se transforma en la segunda, y el área es <span class=\"tex\">2\\int_0^4(e^{-5x}-e^{-20})dx</span>. (A) usa <span class=\"tex\">e^0=1</span> como altura y el <span class=\"tex\">20</span> del exponente como límite: no corresponde. (B) toma las curvas de arriba (que dejan una región sin cerrar) y límites <span class=\"tex\">\\pm5</span>, que son el coeficiente del exponente y no los cortes. (D) resta las tres funciones en una sola integral: <span class=\"tex\">e^{5x}-e^{-5x}</span> es impar y da <span class=\"tex\">0</span> en <span class=\"tex\">[-4,4]</span>, quedaría <span class=\"tex\">-8e^{-20}</span>, un valor negativo que no puede ser un área."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 2 · ej. 3</span>El área que encierran las siguientes tres curvas: <span class=\"tex\">y=x^3</span>, <span class=\"tex\">y=\\dfrac{1}{x}</span>, <span class=\"tex\">y=8</span>, queda determinada por: <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\int_{1/8}^{2}\\left(x^3+\\dfrac{1}{x}\\right)dx</span>",
   "<span class=\"tex\">\\int_0^2\\left(8-x^3-\\dfrac{1}{x}\\right)dx</span>",
   "<span class=\"tex\">15-\\int_{1/8}^{1}\\dfrac{1}{x}\\,dx-\\int_1^2x^3\\,dx</span>",
   "<span class=\"tex\">15-\\int_1^2x^3\\,dx</span>"
  ],
  "c": 2,
  "ex": "La correcta es (C). Cortes: <span class=\"tex\">x^3=8\\Rightarrow x=2</span>; <span class=\"tex\">\\frac1x=8\\Rightarrow x=\\frac18</span>; <span class=\"tex\">x^3=\\frac1x\\Rightarrow x^4=1\\Rightarrow x=1</span> (en <span class=\"tex\">x&gt;0</span>). La región está debajo de <span class=\"tex\">y=8</span> y encima de la curva \"más alta\" entre <span class=\"tex\">x^3</span> y <span class=\"tex\">\\frac1x</span>: es <span class=\"tex\">\\frac1x</span> en <span class=\"tex\">[\\frac18,1]</span> y <span class=\"tex\">x^3</span> en <span class=\"tex\">[1,2]</span>. Entonces área <span class=\"tex\">=\\int_{1/8}^1\\big(8-\\frac1x\\big)dx+\\int_1^2(8-x^3)dx</span>. Las dos integrales de <span class=\"tex\">8</span> suman <span class=\"tex\">8\\cdot\\big(2-\\frac18\\big)=15</span>, y queda <span class=\"tex\">15-\\int_{1/8}^1\\frac1x\\,dx-\\int_1^2x^3dx</span>. (A) suma las curvas en vez de restar a la recta <span class=\"tex\">y=8</span>. (B) integra desde <span class=\"tex\">0</span>, donde <span class=\"tex\">\\frac1x</span> no está definida, y resta las dos curvas a la vez. (D) también arranca de <span class=\"tex\">15</span> pero sólo resta <span class=\"tex\">\\int_1^2x^3</span>: le falta restar <span class=\"tex\">\\int_{1/8}^1\\frac1x\\,dx</span>. Aclaración: en la resolución de la cátedra los cortes están mal escritos (<span class=\"tex\">\\frac1x=8\\to x=8</span> en vez de <span class=\"tex\">x=\\frac18</span>, y <span class=\"tex\">\\frac{1}{x^3}=8</span> en vez de <span class=\"tex\">x^3=\\frac1x</span>), pero el planteo final es el de (C)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 1 · ej. 3</span>El área que encierran las siguientes tres curvas: <span class=\"tex\">y=x^3</span>, <span class=\"tex\">y=\\dfrac{1}{x}</span>, <span class=\"tex\">y=8</span>, queda determinada por: <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\int_{1/8}^{2}\\left(x^3+\\dfrac{1}{x}\\right)dx</span>",
   "<span class=\"tex\">\\int_0^2\\left(8-x^3-\\dfrac{1}{x}\\right)dx</span>",
   "<span class=\"tex\">15-\\int_{1/8}^{1}\\dfrac{1}{x}\\,dx-\\int_1^2x^3\\,dx</span>",
   "<span class=\"tex\">15-\\int_1^2x^3\\,dx</span>"
  ],
  "c": 2,
  "ex": "La correcta es (C). Mismo ejercicio que el del otro tema. Cortes: <span class=\"tex\">x^3=8\\Rightarrow x=2</span>, <span class=\"tex\">\\frac1x=8\\Rightarrow x=\\frac18</span>, <span class=\"tex\">x^3=\\frac1x\\Rightarrow x=1</span>. Debajo de <span class=\"tex\">y=8</span> y encima de la curva más alta: <span class=\"tex\">\\frac1x</span> en <span class=\"tex\">[\\frac18,1]</span> y <span class=\"tex\">x^3</span> en <span class=\"tex\">[1,2]</span>. Área <span class=\"tex\">=\\int_{1/8}^1\\big(8-\\frac1x\\big)dx+\\int_1^2(8-x^3)dx=15-\\int_{1/8}^1\\frac1x\\,dx-\\int_1^2x^3dx</span>. (A) suma las curvas. (B) integra desde <span class=\"tex\">0</span> (donde <span class=\"tex\">\\frac1x</span> no existe) y resta las dos curvas juntas. (D) olvida la integral de <span class=\"tex\">\\frac1x</span> en <span class=\"tex\">[\\frac18,1]</span>. La cátedra escribe mal dos de los cortes en su resolución (ver el otro tema), pero la opción correcta es (C)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 1 · ej. 6</span>La integral definida que calcula el área encerrada por el gráfico de la función <span class=\"tex\">f(x)=4\\ln\\!\\left(\\dfrac{x}{7}\\right)-1</span>, el eje <span class=\"tex\">x</span> y la recta <span class=\"tex\">x=7e</span> es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\int_3^{7e}\\left(4\\ln\\!\\left(\\dfrac{x}{7}\\right)-1\\right)dx</span>",
   "<span class=\"tex\">\\int_0^{7e}\\left(4\\ln\\!\\left(\\dfrac{x}{7}\\right)-1\\right)dx</span>",
   "<span class=\"tex\">\\int_{7e^{\\frac{1}{4}}}^{7e}\\left(4\\ln\\!\\left(\\dfrac{x}{7}\\right)-1\\right)dx</span>",
   "<span class=\"tex\">\\int_0^{7e^{\\frac{1}{4}}}\\left(1-4\\ln\\!\\left(\\dfrac{x}{7}\\right)\\right)dx+\\int_{7e^{\\frac{1}{4}}}^{7e}\\left(4\\ln\\!\\left(\\dfrac{x}{7}\\right)-1\\right)dx</span>"
  ],
  "c": 2,
  "ex": "La correcta es (C). La función corta al eje <span class=\"tex\">x</span> cuando <span class=\"tex\">4\\ln\\frac x7-1=0</span>, es decir <span class=\"tex\">\\ln\\frac x7=\\frac14</span>, <span class=\"tex\">x=7e^{1/4}\\approx9</span>. A la derecha de ese punto <span class=\"tex\">f&gt;0</span> (por ejemplo, <span class=\"tex\">f(7e)=4\\ln e-1=3</span>), así que la región encerrada por la curva, el eje <span class=\"tex\">x</span> y <span class=\"tex\">x=7e</span> va de <span class=\"tex\">x=7e^{1/4}</span> a <span class=\"tex\">x=7e</span>, y el área es <span class=\"tex\">\\int_{7e^{1/4}}^{7e}\\big(4\\ln\\frac x7-1\\big)dx</span>. (A) usa <span class=\"tex\">3</span> como límite inferior, un número que no es el corte. (B) arranca en <span class=\"tex\">0</span>, donde <span class=\"tex\">\\ln</span> no está definida, y además mezcla la parte donde <span class=\"tex\">f&lt;0</span>. (D) agrega la parte entre <span class=\"tex\">0</span> y el corte, pero esa zona no está encerrada: la curva baja sin límite cuando <span class=\"tex\">x\\to0^+</span> y nada la cierra a la izquierda."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 2 · ej. 6</span>La integral definida que calcula el área encerrada por el gráfico de la función <span class=\"tex\">f(x)=4\\ln\\!\\left(\\dfrac{x}{7}\\right)-1</span>, el eje <span class=\"tex\">x</span> y la recta <span class=\"tex\">x=7e</span> es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\int_{7e^{\\frac14}}^{7e}\\left(4\\ln\\!\\left(\\dfrac{x}{7}\\right)-1\\right)dx</span>",
   "<span class=\"tex\">\\int_{3}^{7e}\\left(4\\ln\\!\\left(\\dfrac{x}{7}\\right)-1\\right)dx</span>",
   "<span class=\"tex\">\\int_{0}^{7e}\\left(4\\ln\\!\\left(\\dfrac{x}{7}\\right)-1\\right)dx</span>",
   "<span class=\"tex\">\\int_{0}^{7e^{\\frac14}}\\left(1-4\\ln\\!\\left(\\dfrac{x}{7}\\right)\\right)dx+\\int_{7e^{\\frac14}}^{7e}\\left(4\\ln\\!\\left(\\dfrac{x}{7}\\right)-1\\right)dx</span>"
  ],
  "c": 0,
  "ex": "La correcta es (A). El corte con el eje <span class=\"tex\">x</span> es <span class=\"tex\">4\\ln\\frac x7-1=0\\iff x=7e^{1/4}</span>; desde ahí hasta <span class=\"tex\">x=7e</span> la función es positiva y encierra el área con el eje y la recta. Entonces el área es <span class=\"tex\">\\int_{7e^{1/4}}^{7e}\\big(4\\ln\\frac x7-1\\big)dx</span>. (B) usa <span class=\"tex\">3</span> como límite inferior, que no es el corte. (C) arranca en <span class=\"tex\">0</span>, donde el logaritmo no está definido. (D) suma la zona entre <span class=\"tex\">0</span> y el corte: no está encerrada porque la curva no tiene borde a la izquierda."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 4 · ej. 4</span>El área de la región comprendida entre los gráficos de las funciones <span class=\"tex\">f(x)=\\dfrac{16}{(x-2)^2}</span>; <span class=\"tex\">y=16</span>; <span class=\"tex\">y=4</span> se calcula resolviendo: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\int_0^1(f(x)-4)\\,dx+\\int_3^4(f(x)-4)\\,dx</span>",
   "<span class=\"tex\">\\int_0^1 f(x)\\,dx+\\int_3^4 f(x)\\,dx-8+24</span>",
   "<span class=\"tex\">2\\int_0^1 f(x)\\,dx+24</span>",
   "<span class=\"tex\">\\int_4^{16}(f(x)-4)\\,dx</span>"
  ],
  "c": 1,
  "ex": "La correcta es (B). Cortes de <span class=\"tex\">f(x)=\\frac{16}{(x-2)^2}</span>: con <span class=\"tex\">y=16</span>, <span class=\"tex\">(x-2)^2=1</span>, o sea <span class=\"tex\">x=1</span> y <span class=\"tex\">x=3</span>; con <span class=\"tex\">y=4</span>, <span class=\"tex\">(x-2)^2=4</span>, o sea <span class=\"tex\">x=0</span> y <span class=\"tex\">x=4</span>. La región está arriba de <span class=\"tex\">y=4</span> y abajo de <span class=\"tex\">\\min(f,16)</span>: en <span class=\"tex\">[0,1]</span> y <span class=\"tex\">[3,4]</span> el techo es <span class=\"tex\">f</span>; en <span class=\"tex\">[1,3]</span> el techo es <span class=\"tex\">y=16</span>. Entonces el área es <span class=\"tex\">\\int_0^1(f-4)dx+\\int_1^3(16-4)dx+\\int_3^4(f-4)dx=\\int_0^1f+\\int_3^4f-4-4+24</span>, que es la (B). (A) no tiene el tramo central <span class=\"tex\">[1,3]</span> (le faltan <span class=\"tex\">24</span>). (C) <span class=\"tex\">2\\int_0^1f+24</span> es la (B) pero sin restar el <span class=\"tex\">8</span> (el \"<span class=\"tex\">-4</span>\" de cada tramo lateral, usando que <span class=\"tex\">\\int_3^4f=\\int_0^1f</span> por simetría respecto de <span class=\"tex\">x=2</span>): vale <span class=\"tex\">8</span> más que el área. (D) usa <span class=\"tex\">4</span> y <span class=\"tex\">16</span>, que son alturas, como límites en <span class=\"tex\">x</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 10 · ej. 5</span>El área encerrada por los gráficos de las funciones <span class=\"tex\">f(x)=x^3-4x</span> y <span class=\"tex\">g(x)=5x</span> se puede calcular mediante: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\int_{-3}^{3}(x^3-9x)\\,dx</span>",
   "<span class=\"tex\">\\int_{-3}^{0}(x^3-9x)\\,dx+\\int_{0}^{3}(9x-x^3)\\,dx</span>",
   "<span class=\"tex\">\\int_{-3}^{0}(9x-x^3)\\,dx+\\int_{0}^{3}(x^3-9x)\\,dx</span>",
   "<span class=\"tex\">\\int_{-2}^{0}(x^3-9x)\\,dx+\\int_{0}^{2}(9x-x^3)\\,dx</span>"
  ],
  "c": 1,
  "ex": "La correcta es (B). Cortes: <span class=\"tex\">x^3-4x=5x\\iff x^3-9x=0\\iff x(x-3)(x+3)=0</span>, o sea <span class=\"tex\">x=-3,0,3</span>. Quién está arriba: en <span class=\"tex\">(-3,0)</span> (probá <span class=\"tex\">x=-1</span>: <span class=\"tex\">f=3</span>, <span class=\"tex\">g=-5</span>) es <span class=\"tex\">f</span>, así que el integrando es <span class=\"tex\">f-g=x^3-9x</span>; en <span class=\"tex\">(0,3)</span> (probá <span class=\"tex\">x=1</span>: <span class=\"tex\">f=-3</span>, <span class=\"tex\">g=5</span>) es <span class=\"tex\">g</span>, y el integrando es <span class=\"tex\">g-f=9x-x^3</span>. Eso es la (B). (A) es una sola integral de <span class=\"tex\">f-g</span> en <span class=\"tex\">[-3,3]</span>: como <span class=\"tex\">x^3-9x</span> es impar da <span class=\"tex\">0</span>, no es un área. (C) tiene el orden de las dos funciones al revés en los dos tramos (daría el área con signo negativo). (D) usa <span class=\"tex\">\\pm2</span> como límites, que son ceros de <span class=\"tex\">f</span> pero no cortes con <span class=\"tex\">g</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 9 · ej. 6</span>El área encerrada por los gráficos de las funciones <span class=\"tex\">f(x)=x^3-4x</span> y <span class=\"tex\">g(x)=5x</span> se puede calcular mediante: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\int_{-3}^{0}(x^3-9x)\\,dx+\\int_{0}^{3}(9x-x^3)\\,dx</span>",
   "<span class=\"tex\">\\int_{-3}^{3}(x^3-9x)\\,dx</span>",
   "<span class=\"tex\">\\int_{-3}^{0}(9x-x^3)\\,dx+\\int_{0}^{3}(x^3-9x)\\,dx</span>",
   "<span class=\"tex\">\\int_{-2}^{0}(x^3-9x)\\,dx+\\int_{0}^{2}(9x-x^3)\\,dx</span>"
  ],
  "c": 0,
  "ex": "La correcta es (A). Cortes: <span class=\"tex\">x^3-4x=5x\\iff x(x-3)(x+3)=0</span>, o sea <span class=\"tex\">-3,0,3</span>. En <span class=\"tex\">(-3,0)</span> la de arriba es <span class=\"tex\">f</span> (<span class=\"tex\">x=-1</span>: <span class=\"tex\">f=3&gt;g=-5</span>) y en <span class=\"tex\">(0,3)</span> es <span class=\"tex\">g</span> (<span class=\"tex\">x=1</span>: <span class=\"tex\">g=5&gt;f=-3</span>), así que el área es <span class=\"tex\">\\int_{-3}^0(x^3-9x)dx+\\int_0^3(9x-x^3)dx</span>, la (A). (B) integra <span class=\"tex\">f-g</span> de <span class=\"tex\">-3</span> a <span class=\"tex\">3</span> en un solo tramo: la función es impar y el resultado es <span class=\"tex\">0</span>, no un área. (C) tiene los signos al revés en cada tramo. (D) usa <span class=\"tex\">\\pm2</span> (ceros de <span class=\"tex\">f</span>) en vez de los cortes con <span class=\"tex\">g</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2025 · tema 1 · ej. 6</span>Para calcular el área encerrada por los gráficos de las funciones <span class=\"tex\">f(x)=x^2-x</span> y <span class=\"tex\">g(x)=\\begin{cases}3x &amp; x\\geq 0\\\\ -4x &amp; x&lt;0\\end{cases}</span> se debe resolver: <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\int_{-3}^{1}(g(x)-f(x))\\,dx</span>",
   "<span class=\"tex\">\\int_0^4(g(x)-f(x))\\,dx+\\int_{-3}^0(f(x)-g(x))\\,dx</span>",
   "<span class=\"tex\">\\int_{-3}^{4}(g(x)-f(x))\\,dx</span>",
   "<span class=\"tex\">\\int_0^1(f(x)-g(x))\\,dx+\\int_{-3}^0(g(x)-f(x))\\,dx</span>"
  ],
  "c": 2,
  "ex": "La correcta es (C). Cortes: para <span class=\"tex\">x\\ge0</span>, <span class=\"tex\">x^2-x=3x\\Rightarrow x=0</span> o <span class=\"tex\">x=4</span>; para <span class=\"tex\">x&lt;0</span>, <span class=\"tex\">x^2-x=-4x\\Rightarrow x^2+3x=0\\Rightarrow x=-3</span> (el <span class=\"tex\">0</span> ya está). Entonces los cortes son <span class=\"tex\">x=-3,0,4</span>. Quién está arriba: en <span class=\"tex\">(0,4)</span> (<span class=\"tex\">x=2</span>: <span class=\"tex\">g=6&gt;f=2</span>) y en <span class=\"tex\">(-3,0)</span> (<span class=\"tex\">x=-1</span>: <span class=\"tex\">g=4&gt;f=2</span>) es siempre <span class=\"tex\">g</span>. Por eso alcanza una sola integral de <span class=\"tex\">g-f</span> en <span class=\"tex\">[-3,4]</span>. (A) usa <span class=\"tex\">1</span> como límite: es un cero de <span class=\"tex\">f</span>, no un corte. (B) tiene bien el primer tramo pero en el segundo resta al revés (<span class=\"tex\">f-g</span> es negativo allí). (D) corta el primer tramo en <span class=\"tex\">x=1</span> (un cero de <span class=\"tex\">f</span>, no un corte) y en <span class=\"tex\">[0,1]</span> resta al revés."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 1 · ej. 3</span>El área de la región encerrada entre el gráfico de <span class=\"tex\">f(x)=(4-x^2)\\cdot(e^{3x}-1)</span> y el eje <span class=\"tex\">x</span> se obtiene calculando: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\int_{-2}^{2}f(x)\\,dx</span>",
   "<span class=\"tex\">\\int_0^2 f(x)\\,dx-\\int_{-2}^0 f(x)\\,dx</span>",
   "<span class=\"tex\">\\int_{-2}^0 f(x)\\,dx-\\int_0^2 f(x)\\,dx</span>",
   "<span class=\"tex\">\\int_{-2}^{2}(f(x)-x)\\,dx</span>"
  ],
  "c": 1,
  "ex": "La correcta es (B). <span class=\"tex\">f(x)=(4-x^2)(e^{3x}-1)</span> se anula en <span class=\"tex\">x=\\pm2</span> y en <span class=\"tex\">x=0</span>. Signos: en <span class=\"tex\">(0,2)</span> los dos factores son positivos, entonces <span class=\"tex\">f&gt;0</span>; en <span class=\"tex\">(-2,0)</span>, <span class=\"tex\">4-x^2&gt;0</span> pero <span class=\"tex\">e^{3x}-1&lt;0</span>, entonces <span class=\"tex\">f&lt;0</span>. El área es la integral donde <span class=\"tex\">f&gt;0</span> menos la integral donde <span class=\"tex\">f&lt;0</span>: <span class=\"tex\">\\int_0^2f\\,dx-\\int_{-2}^0f\\,dx</span>. (A) <span class=\"tex\">\\int_{-2}^2f</span> mezcla los dos signos y se compensan. (C) tiene los signos al revés (daría el área con signo negativo). (D) resta <span class=\"tex\">x</span> dentro del integrando: eso sería el área entre <span class=\"tex\">f</span> y la recta <span class=\"tex\">y=x</span>, no el eje <span class=\"tex\">x</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 4 · ej. 1</span>Para hallar el área de la región comprendida entre los gráficos de <span class=\"tex\">f(x)=\\dfrac{x}{x^2+2}</span> y <span class=\"tex\">g(x)=\\dfrac{x}{x+14}</span> se debe calcular: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\int_{-3}^0(f(x)-g(x))\\,dx+\\int_0^4(g(x)-f(x))\\,dx</span>",
   "<span class=\"tex\">\\int_{-2}^0(g(x)-f(x))\\,dx+\\int_0^{14}(f(x)-g(x))\\,dx</span>",
   "<span class=\"tex\">\\int_{-3}^0(g(x)-f(x))\\,dx+\\int_0^4(f(x)-g(x))\\,dx</span>",
   "<span class=\"tex\">\\int_{-3}^{4}(g(x)-f(x))\\,dx</span>"
  ],
  "c": 2,
  "ex": "La correcta es (C). Cortes: <span class=\"tex\">\\frac{x}{x^2+2}=\\frac{x}{x+14}\\iff x(x+14)=x(x^2+2)\\iff x=0</span> o <span class=\"tex\">x^2-x-12=0</span>, o sea <span class=\"tex\">x=4,\\,-3</span>. Quién está arriba: en <span class=\"tex\">(-3,0)</span> (<span class=\"tex\">x=-1</span>: <span class=\"tex\">f=-\\frac13</span>, <span class=\"tex\">g=-\\frac1{13}</span>) es <span class=\"tex\">g</span>; en <span class=\"tex\">(0,4)</span> (<span class=\"tex\">x=1</span>: <span class=\"tex\">f=\\frac13</span>, <span class=\"tex\">g=\\frac1{15}</span>) es <span class=\"tex\">f</span>. Entonces el área es <span class=\"tex\">\\int_{-3}^0(g-f)dx+\\int_0^4(f-g)dx</span>. (A) tiene el orden al revés en los dos tramos. (B) usa <span class=\"tex\">-2</span> y <span class=\"tex\">14</span>, que salen de los coeficientes de las funciones y no son cortes. (D) usa <span class=\"tex\">g-f</span> en todo <span class=\"tex\">[-3,4]</span>, pero en <span class=\"tex\">(0,4)</span> <span class=\"tex\">g-f&lt;0</span>: la integral restaría área en vez de sumarla."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 2 · ej. 4</span>El área de la región encerrada entre el gráfico de <span class=\"tex\">f(x)=(4-x^2)\\cdot(e^{3x}-1)</span> y el eje <span class=\"tex\">x</span> se obtiene calculando: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\int_{-2}^0 f(x)\\,dx-\\int_0^2 f(x)\\,dx</span>",
   "<span class=\"tex\">\\int_{-2}^{2}(f(x)-x)\\,dx</span>",
   "<span class=\"tex\">\\int_{-2}^{2}f(x)\\,dx</span>",
   "<span class=\"tex\">\\int_0^2 f(x)\\,dx-\\int_{-2}^0 f(x)\\,dx</span>"
  ],
  "c": 3,
  "ex": "La correcta es (D). <span class=\"tex\">f(x)=(4-x^2)(e^{3x}-1)</span> tiene ceros en <span class=\"tex\">x=-2</span>, <span class=\"tex\">0</span> y <span class=\"tex\">2</span>. En <span class=\"tex\">(-2,0)</span> es negativa y en <span class=\"tex\">(0,2)</span> es positiva (el factor <span class=\"tex\">e^{3x}-1</span> cambia de signo en <span class=\"tex\">0</span> y <span class=\"tex\">4-x^2&gt;0</span> en todo el intervalo). El área con el eje <span class=\"tex\">x</span> es <span class=\"tex\">\\int_0^2f\\,dx-\\int_{-2}^0f\\,dx</span>. (A) tiene los signos al revés. (B) resta <span class=\"tex\">x</span> al integrando: sería el área respecto de la recta <span class=\"tex\">y=x</span>. (C) integra <span class=\"tex\">f</span> de <span class=\"tex\">-2</span> a <span class=\"tex\">2</span> de una vez y la parte negativa le resta a la positiva."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 10 · ej. 1</span>El área de la región comprendida entre el gráfico de <span class=\"tex\">f(x)=\\sqrt[3]{x-8}</span>, el eje <span class=\"tex\">y</span> y la recta <span class=\"tex\">y=2</span> se obtiene calculando: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\int_0^{16}(2-f(x))\\,dx</span>",
   "<span class=\"tex\">\\int_0^{16}(f(x)-2)\\,dx</span>",
   "<span class=\"tex\">\\int_0^{8}(2-f(x))\\,dx+\\int_8^{16}(f(x)-2)\\,dx</span>",
   "<span class=\"tex\">\\int_0^{8}(f(x)-2)\\,dx+\\int_8^{16}(2-f(x))\\,dx</span>"
  ],
  "c": 0,
  "ex": "La correcta es (A). El corte con la recta <span class=\"tex\">y=2</span> es <span class=\"tex\">\\sqrt[3]{x-8}=2\\iff x-8=8\\iff x=16</span>, y el eje <span class=\"tex\">y</span> es <span class=\"tex\">x=0</span>. En <span class=\"tex\">(0,16)</span> la función es creciente, va de <span class=\"tex\">f(0)=-2</span> a <span class=\"tex\">f(16)=2</span>, así que <span class=\"tex\">f&lt;2</span> en todo el intervalo y el integrando es <span class=\"tex\">2-f</span>: área <span class=\"tex\">=\\int_0^{16}(2-f(x))\\,dx</span>. (B) tiene el orden al revés y daría un valor negativo. (C) y (D) parten en <span class=\"tex\">x=8</span> porque ahí <span class=\"tex\">f</span> cruza el eje <span class=\"tex\">x</span>, pero el área se mide respecto de <span class=\"tex\">y=2</span>, no del eje <span class=\"tex\">x</span>, y <span class=\"tex\">f&lt;2</span> de un lado y del otro del <span class=\"tex\">8</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 9 · ej. 2</span>El área de la región comprendida entre el gráfico de <span class=\"tex\">f(x)=\\sqrt[3]{x-8}</span>, el eje <span class=\"tex\">y</span> y la recta <span class=\"tex\">y=2</span> se obtiene calculando: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\int_0^{8}(2-f(x))\\,dx+\\int_8^{16}(f(x)-2)\\,dx</span>",
   "<span class=\"tex\">\\int_0^{8}(f(x)-2)\\,dx+\\int_8^{16}(2-f(x))\\,dx</span>",
   "<span class=\"tex\">\\int_0^{16}(2-f(x))\\,dx</span>",
   "<span class=\"tex\">\\int_0^{16}(f(x)-2)\\,dx</span>"
  ],
  "c": 2,
  "ex": "La correcta es (C). Es el mismo ejercicio con otro orden de opciones. <span class=\"tex\">\\sqrt[3]{x-8}=2\\Rightarrow x=16</span>, y entre <span class=\"tex\">x=0</span> y <span class=\"tex\">x=16</span> es <span class=\"tex\">f&lt;2</span> (la función crece de <span class=\"tex\">-2</span> a <span class=\"tex\">2</span>). Entonces el área es <span class=\"tex\">\\int_0^{16}(2-f(x))\\,dx</span>. (A) y (B) parten en <span class=\"tex\">x=8</span>, donde <span class=\"tex\">f</span> cruza el eje <span class=\"tex\">x</span>, que acá no interesa porque la referencia es <span class=\"tex\">y=2</span>. (D) tiene el integrando <span class=\"tex\">f-2</span>, negativo en todo el intervalo."
 }
]);

registerReveals('analisis-segundo-parcial', '6', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 3 · ej. 1b</span>Sea <span class=\"tex\">P(x)=3-7(x-1)+(x-1)^2</span> el polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x=1</span> de una función <span class=\"tex\">f</span>. Sea <span class=\"tex\">g(x)=2x+\\int_1^x t^2f(t)\\,dt</span>. Hallar el polinomio de Taylor de orden 2 de la función <span class=\"tex\">g</span> centrado en <span class=\"tex\">x=1</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">Q(x)=2+5(x-1)-\\dfrac{1}{2}(x-1)^2</span>",
  "sol": "Se pide el polinomio de orden 2 de <span class=\"tex\">g(x)=2x+\\int_1^xt^2f(t)\\,dt</span> en <span class=\"tex\">x=1</span>: <span class=\"tex\">Q(x)=g(1)+g'(1)(x-1)+\\frac{g''(1)}{2}(x-1)^2</span>.\n<b>Datos de <span class=\"tex\">f</span></b> (del polinomio <span class=\"tex\">P(x)=3-7(x-1)+(x-1)^2</span> en <span class=\"tex\">x=1</span>): <span class=\"tex\">f(1)=3</span> y <span class=\"tex\">f'(1)=-7</span>.\n<b><span class=\"tex\">g(1)</span>:</b> <span class=\"tex\">2\\cdot1+\\int_1^1t^2f(t)dt=2+0=2</span>.\n<b><span class=\"tex\">g'</span>:</b> por el teorema fundamental, <span class=\"tex\">g'(x)=2+x^2f(x)</span>, entonces <span class=\"tex\">g'(1)=2+f(1)=5</span>.\n<b><span class=\"tex\">g''</span>:</b> se deriva <span class=\"tex\">g'(x)=2+x^2f(x)</span> con la regla del producto: <span class=\"tex\">g''(x)=2xf(x)+x^2f'(x)</span>, entonces <span class=\"tex\">g''(1)=2\\cdot3+(-7)=-1</span>.\n<b>Polinomio:</b> <span class=\"tex\">Q(x)=2+5(x-1)+\\frac{-1}{2}(x-1)^2=2+5(x-1)-\\frac12(x-1)^2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 2 · ej. 1a</span>Sea <span class=\"tex\">f:\\mathbb{R}\\to\\mathbb{R}</span> derivable en todo <span class=\"tex\">\\mathbb{R}</span> hasta orden 3 y sea <span class=\"tex\">p(x)=1+5x-x^2</span> su polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x=1</span>. Sea <span class=\"tex\">g(x)=x^5+xf(x^2)</span>. Calcular <span class=\"tex\">g'(-1)=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">16</span>",
  "sol": "<b>Datos de <span class=\"tex\">f</span>.</b> <span class=\"tex\">p(x)=1+5x-x^2</span> es el polinomio de <span class=\"tex\">f</span> en <span class=\"tex\">x=1</span>; se evalúa en <span class=\"tex\">1</span>: <span class=\"tex\">f(1)=p(1)=1+5-1=5</span> y, como <span class=\"tex\">p'(x)=5-2x</span>, <span class=\"tex\">f'(1)=p'(1)=3</span>.\n<b>Derivar <span class=\"tex\">g</span>.</b> <span class=\"tex\">g(x)=x^5+x\\,f(x^2)</span>: <span class=\"tex\">g'(x)=5x^4+f(x^2)+x\\cdot f'(x^2)\\cdot2x</span> (producto en el segundo término y cadena en <span class=\"tex\">f(x^2)</span>).\n<b>Evaluar en <span class=\"tex\">x=-1</span>.</b> Como <span class=\"tex\">(-1)^2=1</span>, se necesita <span class=\"tex\">f</span> en <span class=\"tex\">1</span>: <span class=\"tex\">g'(-1)=5\\cdot1+f(1)+(-1)\\cdot f'(1)\\cdot(-2)=5+5+2\\cdot3=16</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 2 · ej. 1b</span>Sea <span class=\"tex\">f:\\mathbb{R}\\to\\mathbb{R}</span> derivable en todo <span class=\"tex\">\\mathbb{R}</span> hasta orden 3 y sea <span class=\"tex\">p(x)=1+5x-x^2</span> su polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x=1</span>. Sea <span class=\"tex\">g(x)=x^5+xf(x^2)</span>. Determinar el polinomio de Taylor de orden 1 de <span class=\"tex\">g</span> centrado en <span class=\"tex\">x=-1</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">Q(x)=-6+16(x+1)</span>",
  "sol": "Se pide el polinomio de orden 1 de <span class=\"tex\">g</span> <b>en <span class=\"tex\">x=-1</span></b>: <span class=\"tex\">Q(x)=g(-1)+g'(-1)(x+1)</span>. (La resolución oficial escribe \"en <span class=\"tex\">x=1</span>\", pero el enunciado y las cuentas son en <span class=\"tex\">-1</span>.)\n<span class=\"tex\">g(-1)=(-1)^5+(-1)\\cdot f\\big((-1)^2\\big)=-1-f(1)=-1-5=-6</span>, y del inciso anterior <span class=\"tex\">g'(-1)=16</span>.\nEntonces <span class=\"tex\">Q(x)=-6+16(x+1)</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 1 · ej. 1a</span>Sea <span class=\"tex\">f:\\mathbb{R}\\to\\mathbb{R}</span> derivable en todo <span class=\"tex\">\\mathbb{R}</span> hasta orden 3 y sea <span class=\"tex\">p(x)=1+3x-x^2</span> su polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x=1</span>. Sea <span class=\"tex\">g(x)=x^5+xf(x^2)</span>. Calcular <span class=\"tex\">g'(-1)=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">10</span>",
  "sol": "<b>Datos de <span class=\"tex\">f</span>.</b> <span class=\"tex\">p(x)=1+3x-x^2</span> en <span class=\"tex\">x=1</span>: <span class=\"tex\">f(1)=p(1)=1+3-1=3</span>; <span class=\"tex\">p'(x)=3-2x</span>, entonces <span class=\"tex\">f'(1)=1</span>.\n<b>Derivar <span class=\"tex\">g</span>.</b> <span class=\"tex\">g'(x)=5x^4+f(x^2)+x\\cdot f'(x^2)\\cdot2x</span>.\n<b>Evaluar en <span class=\"tex\">x=-1</span>:</b> <span class=\"tex\">g'(-1)=5+f(1)+(-1)\\cdot f'(1)\\cdot(-2)=5+3+2\\cdot1=10</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 1 · ej. 1b</span>Sea <span class=\"tex\">f:\\mathbb{R}\\to\\mathbb{R}</span> derivable en todo <span class=\"tex\">\\mathbb{R}</span> hasta orden 3 y sea <span class=\"tex\">p(x)=1+3x-x^2</span> su polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x=1</span>. Sea <span class=\"tex\">g(x)=x^5+xf(x^2)</span>. Determinar el polinomio de Taylor de orden 1 de <span class=\"tex\">g</span> centrado en <span class=\"tex\">x=-1</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">Q(x)=-4+10(x+1)</span>",
  "sol": "Polinomio de orden 1 de <span class=\"tex\">g</span> en <span class=\"tex\">x=-1</span>: <span class=\"tex\">Q(x)=g(-1)+g'(-1)(x+1)</span>. <span class=\"tex\">g(-1)=-1+(-1)f(1)=-1-3=-4</span> y <span class=\"tex\">g'(-1)=10</span> (inciso a). Entonces <span class=\"tex\">Q(x)=-4+10(x+1)</span>. (La resolución oficial dice \"en <span class=\"tex\">x=1</span>\" por una errata: el centro pedido es <span class=\"tex\">-1</span>.)"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 1 · ej. 5a</span>Sea la función <span class=\"tex\">f(x)=3\\ln(g(x))+4x^2</span>. Si <span class=\"tex\">P(x)=1+9(x+1)+40(x+1)^2</span> es el polinomio de Taylor de orden 2 de la función <span class=\"tex\">g(x)</span> en <span class=\"tex\">x_0=-1</span>, calcular <span class=\"tex\">f'(x)=</span> ...... (dar la respuesta en función de <span class=\"tex\">g</span>). <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f'(x)=3\\cdot\\dfrac{g'(x)}{g(x)}+8x</span>",
  "sol": "<span class=\"tex\">f(x)=3\\ln\\big(g(x)\\big)+4x^2</span>. Se deriva con la regla de la cadena en el primer término: <span class=\"tex\">\\big(\\ln g(x)\\big)'=\\dfrac{g'(x)}{g(x)}</span>. El segundo término da <span class=\"tex\">8x</span>. Entonces\n<span class=\"tex\">f'(x)=3\\cdot\\dfrac{g'(x)}{g(x)}+8x</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 1 · ej. 5b</span>Sea la función <span class=\"tex\">f(x)=3\\ln(g(x))+4x^2</span>. Si <span class=\"tex\">P(x)=1+9(x+1)+40(x+1)^2</span> es el polinomio de Taylor de orden 2 de la función <span class=\"tex\">g(x)</span> en <span class=\"tex\">x_0=-1</span>, calcular <span class=\"tex\">f'(-1)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f'(-1)=19</span>",
  "sol": "Se parte de <span class=\"tex\">f'(x)=3\\frac{g'(x)}{g(x)}+8x</span>. Del polinomio de <span class=\"tex\">g</span> en <span class=\"tex\">x_0=-1</span>, <span class=\"tex\">P(x)=1+9(x+1)+40(x+1)^2</span>: <span class=\"tex\">g(-1)=P(-1)=1</span> y <span class=\"tex\">g'(-1)=P'(-1)</span>, con <span class=\"tex\">P'(x)=9+80(x+1)</span>, o sea <span class=\"tex\">g'(-1)=9</span>.\nEntonces <span class=\"tex\">f'(-1)=3\\cdot\\dfrac91+8\\cdot(-1)=27-8=19</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 2 · ej. 4a</span>Sea la función <span class=\"tex\">f(x)=4\\ln(g(x))+3x^2</span>. Si <span class=\"tex\">P(x)=1+9(x+1)+40(x+1)^2</span> es el polinomio de Taylor de orden <span class=\"tex\">2</span> de la función <span class=\"tex\">g(x)</span> en <span class=\"tex\">x_0=-1</span>, calcular <span class=\"tex\">f'(x)=</span> ...... (dar la respuesta en función de <span class=\"tex\">g</span>). <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">4\\cdot\\dfrac{g'(x)}{g(x)}+6x</span>",
  "sol": "Mismo ejercicio con otras constantes. <span class=\"tex\">f(x)=4\\ln\\big(g(x)\\big)+3x^2</span>: derivando con la regla de la cadena, <span class=\"tex\">f'(x)=4\\cdot\\dfrac{g'(x)}{g(x)}+6x</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 2 · ej. 4b</span>Sea la función <span class=\"tex\">f(x)=4\\ln(g(x))+3x^2</span>. Si <span class=\"tex\">P(x)=1+9(x+1)+40(x+1)^2</span> es el polinomio de Taylor de orden <span class=\"tex\">2</span> de la función <span class=\"tex\">g(x)</span> en <span class=\"tex\">x_0=-1</span>, calcular <span class=\"tex\">f'(-1)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">30</span>",
  "sol": "De <span class=\"tex\">P(x)=1+9(x+1)+40(x+1)^2</span> (polinomio de <span class=\"tex\">g</span> en <span class=\"tex\">-1</span>): <span class=\"tex\">g(-1)=1</span> y <span class=\"tex\">g'(-1)=P'(-1)=9</span>. Entonces <span class=\"tex\">f'(-1)=4\\cdot\\dfrac91+6\\cdot(-1)=36-6=30</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 4 · ej. 1b</span>Considere la función <span class=\"tex\">h(x)=x\\int_0^x e^{t^2}\\,dt+9</span>. Hallar el polinomio de Taylor de orden <span class=\"tex\">2</span> centrado en <span class=\"tex\">x_0=0</span> de la función <span class=\"tex\">h</span>: ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">P(x)=9+x^2</span>",
  "sol": "El polinomio de orden 2 de <span class=\"tex\">h</span> en <span class=\"tex\">x_0=0</span> es <span class=\"tex\">P(x)=h(0)+h'(0)x+\\frac{h''(0)}{2}x^2</span>.\n<span class=\"tex\">h(0)=0\\cdot\\int_0^0e^{t^2}dt+9=9</span>.\n<span class=\"tex\">h'(x)=\\int_0^xe^{t^2}dt+x\\,e^{x^2}</span>, entonces <span class=\"tex\">h'(0)=0+0=0</span>.\n<span class=\"tex\">h''(x)=2e^{x^2}(1+x^2)</span> (se obtuvo en el inciso anterior), entonces <span class=\"tex\">h''(0)=2</span>.\nPor lo tanto <span class=\"tex\">P(x)=9+0\\cdot x+\\frac22x^2=9+x^2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2025 · tema 1 · ej. 1a</span>Sea <span class=\"tex\">p(x)=5+3(x-2)+\\frac{3}{2}(x-2)^2</span> el polinomio de Taylor de orden 2 de la función <span class=\"tex\">f</span> centrado en <span class=\"tex\">x=2</span> y sea la función <span class=\"tex\">g(x)=f(x^2-14)+x\\cdot f'(x-2)</span>. Calcular <span class=\"tex\">g'(4)=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">39</span>",
  "sol": "<b>Datos de <span class=\"tex\">f</span>.</b> <span class=\"tex\">p(x)=5+3(x-2)+\\frac32(x-2)^2</span> en <span class=\"tex\">x=2</span> da <span class=\"tex\">f(2)=5</span>, <span class=\"tex\">f'(2)=3</span> y <span class=\"tex\">f''(2)=2\\cdot\\frac32=3</span>.\n<b>Derivar <span class=\"tex\">g</span>.</b> <span class=\"tex\">g(x)=f(x^2-14)+x\\,f'(x-2)</span>. Por la regla de la cadena y del producto: <span class=\"tex\">g'(x)=f'(x^2-14)\\cdot2x+f'(x-2)+x\\,f''(x-2)</span>.\n<b>Evaluar en <span class=\"tex\">x=4</span>.</b> <span class=\"tex\">4^2-14=2</span> y <span class=\"tex\">4-2=2</span>, así que todo se evalúa en <span class=\"tex\">2</span>: <span class=\"tex\">g'(4)=f'(2)\\cdot8+f'(2)+4f''(2)=3\\cdot8+3+4\\cdot3=24+3+12=39</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2025 · tema 1 · ej. 1b</span>Sea <span class=\"tex\">p(x)=5+3(x-2)+\\frac{3}{2}(x-2)^2</span> el polinomio de Taylor de orden 2 de la función <span class=\"tex\">f</span> centrado en <span class=\"tex\">x=2</span> y sea la función <span class=\"tex\">g(x)=f(x^2-14)+x\\cdot f'(x-2)</span>. Calcular el polinomio de Taylor de orden 1 de <span class=\"tex\">g</span> centrado en <span class=\"tex\">x_0=4</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">P(x)=17+39(x-4)</span>",
  "sol": "Polinomio de orden 1 de <span class=\"tex\">g</span> en <span class=\"tex\">x_0=4</span>: <span class=\"tex\">P(x)=g(4)+g'(4)(x-4)</span>.\n<span class=\"tex\">g(4)=f(4^2-14)+4\\,f'(4-2)=f(2)+4f'(2)=5+12=17</span>.\n<span class=\"tex\">g'(4)=39</span> (inciso a). Entonces <span class=\"tex\">P(x)=17+39(x-4)</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 1 · ej. 2a</span>Sea <span class=\"tex\">g(x)=4+6x+(f(x))^3</span>. Si el polinomio de Taylor de orden 2 en <span class=\"tex\">x_0=0</span> de <span class=\"tex\">g</span> es <span class=\"tex\">p(x)=5+18x+\\dfrac{9}{2}x^2</span>, calcular <span class=\"tex\">g'(0)</span>: ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">18</span>",
  "sol": "El polinomio de Taylor de <span class=\"tex\">g</span> en <span class=\"tex\">x_0=0</span> es <span class=\"tex\">p(x)=5+18x+\\frac92x^2</span>, y su coeficiente de <span class=\"tex\">x</span> es <span class=\"tex\">g'(0)</span>. Entonces <span class=\"tex\">g'(0)=p'(0)=18</span> (y también <span class=\"tex\">g(0)=5</span>, <span class=\"tex\">g''(0)=9</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 1 · ej. 2b</span>Sea <span class=\"tex\">g(x)=4+6x+(f(x))^3</span>. Si el polinomio de Taylor de orden 2 en <span class=\"tex\">x_0=0</span> de <span class=\"tex\">g</span> es <span class=\"tex\">p(x)=5+18x+\\dfrac{9}{2}x^2</span>, hallar el polinomio de Taylor de orden 2 de <span class=\"tex\">f</span> en <span class=\"tex\">x_0=0</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">P(x)=1+4x-\\dfrac{29}{2}x^2</span>",
  "sol": "<b>Datos de <span class=\"tex\">g</span>:</b> <span class=\"tex\">g(0)=5</span>, <span class=\"tex\">g'(0)=18</span>, <span class=\"tex\">g''(0)=2\\cdot\\frac92=9</span>.\n<b>Derivadas de <span class=\"tex\">g(x)=4+6x+(f(x))^3</span>:</b> <span class=\"tex\">g'(x)=6+3f(x)^2f'(x)</span> y <span class=\"tex\">g''(x)=3\\big(2f(x)f'(x)^2+f(x)^2f''(x)\\big)</span>.\n<b><span class=\"tex\">f(0)</span>:</b> <span class=\"tex\">g(0)=4+f(0)^3=5\\Rightarrow f(0)^3=1\\Rightarrow f(0)=1</span>.\n<b><span class=\"tex\">f'(0)</span>:</b> <span class=\"tex\">g'(0)=6+3\\cdot1\\cdot f'(0)=18\\Rightarrow f'(0)=4</span>.\n<b><span class=\"tex\">f''(0)</span>:</b> <span class=\"tex\">g''(0)=3\\big(2\\cdot1\\cdot16+1\\cdot f''(0)\\big)=96+3f''(0)=9\\Rightarrow f''(0)=-29</span>.\n<b>Polinomio de <span class=\"tex\">f</span>:</b> <span class=\"tex\">P(x)=1+4x+\\frac{-29}{2}x^2=1+4x-\\frac{29}{2}x^2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 4 · ej. 5a</span>Sean <span class=\"tex\">f</span> una función cuyo polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x_0=0</span> es <span class=\"tex\">P(x)=6x+x^2</span> y <span class=\"tex\">g(x)=f(6x)-5f'(x)</span>. Calcular <span class=\"tex\">g'(0)</span>: ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">26</span>",
  "sol": "<b>Datos de <span class=\"tex\">f</span>.</b> <span class=\"tex\">P(x)=6x+x^2</span> en <span class=\"tex\">x_0=0</span>: <span class=\"tex\">f(0)=0</span>, <span class=\"tex\">f'(0)=P'(0)=6</span> (porque <span class=\"tex\">P'(x)=6+2x</span>) y <span class=\"tex\">f''(0)=P''(0)=2</span>.\n<b>Derivar <span class=\"tex\">g</span>.</b> <span class=\"tex\">g(x)=f(6x)-5f'(x)</span>: <span class=\"tex\">g'(x)=6f'(6x)-5f''(x)</span> (cadena en el primero).\n<b>Evaluar en <span class=\"tex\">0</span>:</b> <span class=\"tex\">g'(0)=6f'(0)-5f''(0)=6\\cdot6-5\\cdot2=36-10=26</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 4 · ej. 5b</span>Sean <span class=\"tex\">f</span> una función cuyo polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x_0=0</span> es <span class=\"tex\">P(x)=6x+x^2</span> y <span class=\"tex\">g(x)=f(6x)-5f'(x)</span>. Hallar el polinomio de Taylor de la función <span class=\"tex\">g(x)</span> de orden 1 centrado en <span class=\"tex\">x_0=0</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">q(x)=-30+26x</span>",
  "sol": "Polinomio de orden 1 de <span class=\"tex\">g</span> en <span class=\"tex\">0</span>: <span class=\"tex\">q(x)=g(0)+g'(0)\\,x</span>. <span class=\"tex\">g(0)=f(0)-5f'(0)=0-30=-30</span> y <span class=\"tex\">g'(0)=26</span> (inciso a). Entonces <span class=\"tex\">q(x)=-30+26x</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 2 · ej. 2a</span>Sea <span class=\"tex\">g(x)=4+6x+(f(x))^3</span>. Si el polinomio de Taylor de orden 2 en <span class=\"tex\">x_0=0</span> de <span class=\"tex\">g</span> es <span class=\"tex\">p(x)=5+18x+\\dfrac{9}{2}x^2</span>, calcular <span class=\"tex\">g'(0)</span>: ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">18</span>",
  "sol": "Mismo ejercicio que el del tema 1. El polinomio de <span class=\"tex\">g</span> en <span class=\"tex\">0</span> es <span class=\"tex\">p(x)=5+18x+\\frac92x^2</span>; el coeficiente de <span class=\"tex\">x</span> es <span class=\"tex\">g'(0)</span>. Entonces <span class=\"tex\">g'(0)=18</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 2 · ej. 2b</span>Sea <span class=\"tex\">g(x)=4+6x+(f(x))^3</span>. Si el polinomio de Taylor de orden 2 en <span class=\"tex\">x_0=0</span> de <span class=\"tex\">g</span> es <span class=\"tex\">p(x)=5+18x+\\dfrac{9}{2}x^2</span>, hallar el polinomio de Taylor de orden 2 de <span class=\"tex\">f</span> en <span class=\"tex\">x_0=0</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">P(x)=1+4x-\\dfrac{29}{2}x^2</span>",
  "sol": "Como en el tema 1: <span class=\"tex\">g(0)=5</span>, <span class=\"tex\">g'(0)=18</span>, <span class=\"tex\">g''(0)=9</span>. Con <span class=\"tex\">g'=6+3f^2f'</span> y <span class=\"tex\">g''=3(2ff'^2+f^2f'')</span>: <span class=\"tex\">4+f(0)^3=5\\Rightarrow f(0)=1</span>; <span class=\"tex\">6+3f'(0)=18\\Rightarrow f'(0)=4</span>; <span class=\"tex\">3(2\\cdot16+f''(0))=9\\Rightarrow f''(0)=-29</span>. El polinomio de <span class=\"tex\">f</span> es <span class=\"tex\">P(x)=1+4x-\\frac{29}{2}x^2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 10 · ej. 5a</span>Sean la función <span class=\"tex\">f(x)=(x+b)\\cdot\\operatorname{sen}(x)+x^2+3</span> y <span class=\"tex\">p(x)=3+10x+3ax^2</span> su polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x_0=0</span>. Determinar los valores de <span class=\"tex\">a</span> y <span class=\"tex\">b</span>. a) <span class=\"tex\">a=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=\\dfrac{2}{3}</span>",
  "sol": "Se igualan las derivadas de <span class=\"tex\">f</span> en <span class=\"tex\">0</span> con las de <span class=\"tex\">p(x)=3+10x+3ax^2</span>.\n<b>Primera derivada:</b> <span class=\"tex\">f'(x)=\\operatorname{sen}x+(x+b)\\cos x+2x</span>, entonces <span class=\"tex\">f'(0)=b</span>. Por el polinomio, <span class=\"tex\">p'(x)=10+6ax</span>, entonces <span class=\"tex\">p'(0)=10</span>. Igualando, <span class=\"tex\">b=10</span>.\n<b>Segunda derivada:</b> <span class=\"tex\">f''(x)=\\cos x+\\cos x-(x+b)\\operatorname{sen}x+2</span>, entonces <span class=\"tex\">f''(0)=1+1-0+2=4</span>. Por el polinomio, <span class=\"tex\">p''(x)=6a</span>. Igualando, <span class=\"tex\">6a=4\\Rightarrow a=\\frac23</span>.\n(Control: <span class=\"tex\">f(0)=b\\cdot0+0+3=3=p(0)</span>.)"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 10 · ej. 5b</span>Sean la función <span class=\"tex\">f(x)=(x+b)\\cdot\\operatorname{sen}(x)+x^2+3</span> y <span class=\"tex\">p(x)=3+10x+3ax^2</span> su polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x_0=0</span>. Determinar los valores de <span class=\"tex\">a</span> y <span class=\"tex\">b</span>. b) <span class=\"tex\">b=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">b=10</span>",
  "sol": "Como <span class=\"tex\">f'(x)=\\operatorname{sen}x+(x+b)\\cos x+2x</span>, se tiene <span class=\"tex\">f'(0)=b</span>. Para que <span class=\"tex\">p(x)=3+10x+3ax^2</span> sea el polinomio de <span class=\"tex\">f</span> debe ser <span class=\"tex\">f'(0)=p'(0)=10</span>. Entonces <span class=\"tex\">b=10</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 9 · ej. 4a</span>Sean la función <span class=\"tex\">f(x)=(x+a)\\cdot\\operatorname{sen}(x)+x^2+3</span> y <span class=\"tex\">p(x)=3+10x+3bx^2</span> su polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x_0=0</span>. Determinar los valores de <span class=\"tex\">a</span> y <span class=\"tex\">b</span>. a) <span class=\"tex\">a=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=10</span>",
  "sol": "En este tema el parámetro del <span class=\"tex\">\\operatorname{sen}</span> es <span class=\"tex\">a</span> y el del término cuadrático es <span class=\"tex\">b</span>: <span class=\"tex\">f(x)=(x+a)\\operatorname{sen}x+x^2+3</span> y <span class=\"tex\">p(x)=3+10x+3bx^2</span>. Derivando, <span class=\"tex\">f'(x)=\\operatorname{sen}x+(x+a)\\cos x+2x</span>, entonces <span class=\"tex\">f'(0)=a</span>; y <span class=\"tex\">p'(0)=10</span>. Por lo tanto <span class=\"tex\">a=10</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 9 · ej. 4b</span>Sean la función <span class=\"tex\">f(x)=(x+a)\\cdot\\operatorname{sen}(x)+x^2+3</span> y <span class=\"tex\">p(x)=3+10x+3bx^2</span> su polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x_0=0</span>. Determinar los valores de <span class=\"tex\">a</span> y <span class=\"tex\">b</span>. b) <span class=\"tex\">b=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">b=\\dfrac{2}{3}</span>",
  "sol": "<span class=\"tex\">f''(x)=\\cos x+\\cos x-(x+a)\\operatorname{sen}x+2</span>, entonces <span class=\"tex\">f''(0)=4</span>. Del polinomio, <span class=\"tex\">p''(x)=6b</span>. Igualando, <span class=\"tex\">6b=4\\Rightarrow b=\\frac23</span>."
 }
]);

registerReveals('analisis-segundo-parcial', '7', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 3 · ej. 6</span>La serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{2^{2n}+3^{n+1}}{7^n}</span> converge a: .......... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">\\dfrac{43}{12}</span>",
  "sol": "<b>Paso 1.</b> Separar potencias: <span class=\"tex\">2^{2n}=4^n</span> y <span class=\"tex\">3^{n+1}=3\\cdot3^n</span>. Entonces <span class=\"tex\">\\dfrac{2^{2n}+3^{n+1}}{7^n}=\\left(\\dfrac47\\right)^n+3\\left(\\dfrac37\\right)^n</span>.\n<b>Paso 2.</b> Las razones <span class=\"tex\">\\frac47</span> y <span class=\"tex\">\\frac37</span> son menores que 1, así que las dos series convergen. Como arrancan en <span class=\"tex\">n=1</span>, cada una vale <span class=\"tex\">\\frac{r}{1-r}</span>.\n<b>Paso 3.</b> <span class=\"tex\">\\sum_{n\\ge1}\\left(\\frac47\\right)^n=\\dfrac{4/7}{1-4/7}=\\dfrac{4/7}{3/7}=\\dfrac43</span> y <span class=\"tex\">3\\sum_{n\\ge1}\\left(\\frac37\\right)^n=3\\cdot\\dfrac{3/7}{4/7}=3\\cdot\\dfrac34=\\dfrac94</span>.\n<b>Paso 4.</b> Total: <span class=\"tex\">\\dfrac43+\\dfrac94=\\dfrac{16}{12}+\\dfrac{27}{12}=\\dfrac{43}{12}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 4 · ej. 6</span>Calcular <span class=\"tex\">\\sum_{k=0}^{\\infty}\\dfrac{8\\cdot 2^{2k+1}-63-32^{\\frac{2k}{5}}}{4^{3k+2}}=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">-3</span>",
  "sol": "<b>Paso 1.</b> Pasar todo a potencias de <span class=\"tex\">k</span>. <span class=\"tex\">8\\cdot2^{2k+1}=16\\cdot4^k</span> y <span class=\"tex\">32^{2k/5}=(2^5)^{2k/5}=2^{2k}=4^k</span>. El numerador es <span class=\"tex\">16\\cdot4^k-63-4^k=15\\cdot4^k-63</span>. El denominador es <span class=\"tex\">4^{3k+2}=16\\cdot64^k</span>.\n<b>Paso 2.</b> Dividir: <span class=\"tex\">\\dfrac{15\\cdot4^k-63}{16\\cdot64^k}=\\dfrac{15}{16}\\left(\\dfrac{4}{64}\\right)^k-\\dfrac{63}{16}\\left(\\dfrac{1}{64}\\right)^k=\\dfrac{15}{16}\\left(\\dfrac1{16}\\right)^k-\\dfrac{63}{16}\\left(\\dfrac1{64}\\right)^k</span>.\n<b>Paso 3.</b> Las dos razones (<span class=\"tex\">\\frac1{16}</span> y <span class=\"tex\">\\frac1{64}</span>) son menores que 1, y las series arrancan en <span class=\"tex\">k=0</span>: valen <span class=\"tex\">\\frac{1}{1-r}</span>. <span class=\"tex\">\\sum_{k\\ge0}\\left(\\frac1{16}\\right)^k=\\frac{16}{15}</span> y <span class=\"tex\">\\sum_{k\\ge0}\\left(\\frac1{64}\\right)^k=\\frac{64}{63}</span>.\n<b>Paso 4.</b> Total: <span class=\"tex\">\\dfrac{15}{16}\\cdot\\dfrac{16}{15}-\\dfrac{63}{16}\\cdot\\dfrac{64}{63}=1-4=-3</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 10 · ej. 6</span>Determinar el valor de <span class=\"tex\">k\\in\\mathbb{R}</span> sabiendo que <span class=\"tex\">\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{k\\,2^{n+1}}{3^{2n}}=8</span>. <span class=\"tex\">k=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">k=14</span>",
  "sol": "<b>Paso 1.</b> Sacar las constantes: <span class=\"tex\">\\dfrac{k\\,2^{n+1}}{3^{2n}}=\\dfrac{2k\\cdot2^n}{9^n}=2k\\left(\\dfrac29\\right)^n</span>.\n<b>Paso 2.</b> La razón <span class=\"tex\">\\frac29</span> es menor que 1 y la serie arranca en <span class=\"tex\">n=1</span>: <span class=\"tex\">\\sum_{n\\ge1}\\left(\\frac29\\right)^n=\\dfrac{2/9}{1-2/9}=\\dfrac{2/9}{7/9}=\\dfrac27</span>.\n<b>Paso 3.</b> La suma es <span class=\"tex\">2k\\cdot\\dfrac27=\\dfrac{4k}{7}</span>. Igualando a <span class=\"tex\">8</span>: <span class=\"tex\">\\dfrac{4k}{7}=8\\Rightarrow k=14</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 9 · ej. 5</span>Determinar el valor de <span class=\"tex\">k\\in\\mathbb{R}</span> sabiendo que <span class=\"tex\">\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{k\\,2^{n+1}}{3^{2n}}=8</span>. <span class=\"tex\">k=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">k=14</span>",
  "sol": "Mismo ejercicio que el del tema 10. <span class=\"tex\">\\frac{k\\,2^{n+1}}{3^{2n}}=2k\\left(\\frac29\\right)^n</span> y <span class=\"tex\">\\sum_{n\\ge1}\\left(\\frac29\\right)^n=\\frac{2/9}{7/9}=\\frac27</span>. La suma es <span class=\"tex\">2k\\cdot\\frac27=\\frac{4k}{7}=8</span>, entonces <span class=\"tex\">k=14</span>."
 }
]);

registerExercises('analisis-segundo-parcial', '7', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 4 · ej. 3</span>La suma de la serie <span class=\"tex\">\\sum_{n=2}^{\\infty}\\dfrac{4\\cdot 3^n+4^n}{7^n}</span> es: <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "opts": [
   "<span class=\"tex\">\\dfrac{43}{21}</span>",
   "<span class=\"tex\">\\dfrac{13}{3}</span>",
   "<span class=\"tex\">\\dfrac{28}{3}</span>",
   "<span class=\"tex\">\\dfrac{13}{12}</span>"
  ],
  "c": 0,
  "ex": "La correcta es (A). Se separa <span class=\"tex\">\\frac{4\\cdot3^n+4^n}{7^n}=4\\left(\\frac37\\right)^n+\\left(\\frac47\\right)^n</span>. La serie arranca en <span class=\"tex\">n=2</span>, así que cada una vale <span class=\"tex\">\\frac{r^2}{1-r}</span>: <span class=\"tex\">4\\cdot\\dfrac{(3/7)^2}{4/7}=4\\cdot\\dfrac{9/49}{4/7}=\\dfrac97</span> y <span class=\"tex\">\\dfrac{(4/7)^2}{3/7}=\\dfrac{16/49}{3/7}=\\dfrac{16}{21}</span>. Total: <span class=\"tex\">\\dfrac97+\\dfrac{16}{21}=\\dfrac{27}{21}+\\dfrac{16}{21}=\\dfrac{43}{21}</span>. Cada otra opción es un error típico: (B) <span class=\"tex\">\\frac{13}{3}</span> es la suma desde <span class=\"tex\">n=1</span> (<span class=\"tex\">4\\cdot\\frac34+\\frac43</span>); (C) <span class=\"tex\">\\frac{28}{3}</span> es la suma desde <span class=\"tex\">n=0</span> (<span class=\"tex\">4\\cdot\\frac74+\\frac73</span>); (D) <span class=\"tex\">\\frac{13}{12}</span> sale de olvidarse el factor <span class=\"tex\">4</span> del primer término (<span class=\"tex\">\\frac{9}{28}+\\frac{16}{21}</span>)."
 }
]);

registerReveals('analisis-segundo-parcial', '8', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 2 · ej. 6</span>Determinar el valor de <span class=\"tex\">k\\in\\mathbb{R}_{\\geq0}</span> de manera tal que el radio de convergencia de la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{k^nx^n}{\\sqrt[n]{5^n+2^n}}</span> sea <span class=\"tex\">\\dfrac{5}{2}</span>. <span class=\"tex\">k=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">\\dfrac{2}{5}</span>",
  "sol": "<b>Paso 1.</b> El término general es <span class=\"tex\">a_n=\\dfrac{k^nx^n}{\\sqrt[n]{5^n+2^n}}=\\dfrac{(kx)^n}{(5^n+2^n)^{1/n}}</span>. Se aplica el criterio de la raíz <span class=\"tex\">n</span>-ésima: <span class=\"tex\">\\sqrt[n]{|a_n|}=\\dfrac{k|x|}{(5^n+2^n)^{1/n^2}}</span> (la raíz <span class=\"tex\">n</span>-ésima del denominador, que ya es una raíz <span class=\"tex\">n</span>-ésima, es una raíz de índice <span class=\"tex\">n^2</span>).\n<b>Paso 2.</b> Se calcula el límite del denominador. <span class=\"tex\">5^n\\le5^n+2^n\\le2\\cdot5^n</span>, entonces <span class=\"tex\">5\\le(5^n+2^n)^{1/n}\\le5\\cdot2^{1/n}\\to5</span>, es decir <span class=\"tex\">(5^n+2^n)^{1/n}\\to5</span>. Elevando a <span class=\"tex\">\\frac1n</span> una vez más: <span class=\"tex\">(5^n+2^n)^{1/n^2}=\\big((5^n+2^n)^{1/n}\\big)^{1/n}\\to5^0=1</span>.\n<b>Paso 3.</b> <span class=\"tex\">L=k|x|&lt;1\\iff|x|&lt;\\frac1k</span>, entonces el radio es <span class=\"tex\">\\frac1k</span>.\n<b>Paso 4.</b> <span class=\"tex\">\\frac1k=\\frac52\\Rightarrow k=\\frac25</span>.\nAclaración sobre el índice: la resolución de la cátedra escribe <span class=\"tex\">\\sqrt[n^2]{5^n+2^n}</span> y es correcta. (Si el denominador fuera <span class=\"tex\">5^n+2^n</span> sin raíz, el límite del denominador sería <span class=\"tex\">5</span> y el radio <span class=\"tex\">\\frac5k</span>: es otro ejercicio.)"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 1 · ej. 6</span>Determinar el valor de <span class=\"tex\">k\\in\\mathbb{R}_{\\geq0}</span> de manera tal que el radio de convergencia de la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{k^nx^n}{\\sqrt[n]{5^n+2^n}}</span> sea <span class=\"tex\">\\dfrac{3}{2}</span>. <span class=\"tex\">k=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">\\dfrac{2}{3}</span>",
  "sol": "Mismo ejercicio con radio <span class=\"tex\">\\frac32</span>. Con el criterio de la raíz: <span class=\"tex\">\\sqrt[n]{|a_n|}=\\dfrac{k|x|}{(5^n+2^n)^{1/n^2}}\\to k|x|</span>, porque <span class=\"tex\">(5^n+2^n)^{1/n^2}\\to1</span> (el término <span class=\"tex\">5^n</span> domina y <span class=\"tex\">5^{1/n}\\to1</span>). La serie converge si <span class=\"tex\">k|x|&lt;1</span>, o sea <span class=\"tex\">|x|&lt;\\frac1k</span>, y el radio es <span class=\"tex\">\\frac1k</span>. Igualando <span class=\"tex\">\\frac1k=\\frac32</span> queda <span class=\"tex\">k=\\frac23</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 1 · ej. 2a</span>Sea la serie <span class=\"tex\">\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{4^n}{n^3}(x-3)^n</span>. Determinar el radio de convergencia de la serie: ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">R=\\dfrac{1}{4}</span>",
  "sol": "<b>Raíz:</b> <span class=\"tex\">\\sqrt[n]{\\left|\\frac{4^n}{n^3}(x-3)^n\\right|}=\\dfrac{4}{\\sqrt[n]{n^3}}\\,|x-3|\\to4\\,|x-3|</span>, porque <span class=\"tex\">\\sqrt[n]{n^3}\\to1</span>.\n<b>Condición:</b> <span class=\"tex\">4|x-3|&lt;1\\iff|x-3|&lt;\\frac14</span>. El radio es <span class=\"tex\">R=\\frac14</span> (y el intervalo abierto es <span class=\"tex\">\\left(\\frac{11}{4};\\frac{13}{4}\\right)</span>, centro <span class=\"tex\">3</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 2 · ej. 2a</span>Sea la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{5^n}{n^3}(x-3)^n</span>. Determinar el radio de convergencia de la serie: ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac15</span>",
  "sol": "Mismo ejercicio con <span class=\"tex\">5^n</span>. <span class=\"tex\">\\sqrt[n]{\\left|\\frac{5^n}{n^3}(x-3)^n\\right|}=\\frac{5}{\\sqrt[n]{n^3}}|x-3|\\to5|x-3|</span>. La serie converge si <span class=\"tex\">5|x-3|&lt;1</span>, o sea <span class=\"tex\">|x-3|&lt;\\frac15</span>, y el radio es <span class=\"tex\">\\frac15</span> (intervalo abierto <span class=\"tex\">\\left(\\frac{14}{5};\\frac{16}{5}\\right)</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 10 · ej. 3a</span>Sea la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{n+1}{5^n\\cdot\\sqrt n}(x-3)^n</span>. Determinar el radio de convergencia de la serie: ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">5</span>",
  "sol": "<b>Raíz:</b> <span class=\"tex\">\\sqrt[n]{\\left|\\frac{n+1}{5^n\\sqrt n}(x-3)^n\\right|}=\\dfrac{1}{5}\\sqrt[n]{\\dfrac{n+1}{\\sqrt n}}\\,|x-3|\\to\\dfrac15|x-3|</span>, porque la raíz <span class=\"tex\">n</span>-ésima de un cociente de potencias de <span class=\"tex\">n</span> tiende a <span class=\"tex\">1</span>.\n<b>Condición:</b> <span class=\"tex\">\\frac15|x-3|&lt;1\\iff|x-3|&lt;5</span>. El radio es <span class=\"tex\">R=5</span> y el intervalo abierto es <span class=\"tex\">(-2;8)</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 9 · ej. 2a</span>Sea la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{n+1}{5^n\\cdot\\sqrt n}(x-3)^n</span>. Determinar el radio de convergencia de la serie: ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">5</span>",
  "sol": "Es el ejercicio del recuperatorio del 12/11/2024, tema 10. <span class=\"tex\">\\sqrt[n]{|a_n|}=\\frac15\\sqrt[n]{\\frac{n+1}{\\sqrt n}}\\,|x-3|\\to\\frac{|x-3|}{5}</span>, que es menor que <span class=\"tex\">1</span> si <span class=\"tex\">|x-3|&lt;5</span>. El radio de convergencia es <span class=\"tex\">5</span>."
 }
]);

registerExercises('analisis-segundo-parcial', '8', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 1 · ej. 2b</span>Sea la serie <span class=\"tex\">\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{4^n}{n^3}(x-3)^n</span>. Determinar todos los <span class=\"tex\">x\\in\\mathbb{R}</span> para los cuales la serie es convergente. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\left[\\dfrac{11}{4};\\dfrac{13}{4}\\right]</span>",
   "<span class=\"tex\">\\left(\\dfrac{11}{4};\\dfrac{13}{4}\\right)</span>",
   "<span class=\"tex\">\\left[\\dfrac{11}{4};\\dfrac{13}{4}\\right)</span>",
   "<span class=\"tex\">\\left(\\dfrac{11}{4};\\dfrac{13}{4}\\right]</span>"
  ],
  "c": 0,
  "ex": "La correcta es (A). Radio <span class=\"tex\">\\frac14</span> con centro <span class=\"tex\">3</span>: la serie converge seguro en <span class=\"tex\">\\left(\\frac{11}4;\\frac{13}4\\right)</span>. Extremos: en <span class=\"tex\">x=\\frac{13}{4}</span> es <span class=\"tex\">x-3=\\frac14</span> y queda <span class=\"tex\">\\sum\\frac{4^n}{n^3}\\cdot\\frac1{4^n}=\\sum\\frac1{n^3}</span>, serie <span class=\"tex\">p</span> con <span class=\"tex\">p=3&gt;1</span>: converge. En <span class=\"tex\">x=\\frac{11}4</span> es <span class=\"tex\">x-3=-\\frac14</span> y queda <span class=\"tex\">\\sum\\frac{(-1)^n}{n^3}</span>, que converge (absolutamente, por la misma serie <span class=\"tex\">p</span>). Como convergen los dos extremos, el intervalo es el cerrado <span class=\"tex\">\\left[\\frac{11}{4};\\frac{13}{4}\\right]</span>. (B) deja afuera los dos extremos; (C) deja afuera el extremo <span class=\"tex\">\\frac{13}4</span>; (D) deja afuera el extremo <span class=\"tex\">\\frac{11}4</span>. Todas ellas fallan porque en los dos extremos la serie sí converge."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 05/11/2024 · tema 2 · ej. 2b</span>Sea la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{5^n}{n^3}(x-3)^n</span>. Determinar todos los <span class=\"tex\">x\\in\\mathbb{R}</span> para los cuales la serie es convergente. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\left[\\dfrac{14}{5};\\dfrac{16}{5}\\right)</span>",
   "<span class=\"tex\">\\left(\\dfrac{14}{5};\\dfrac{16}{5}\\right]</span>",
   "<span class=\"tex\">\\left[\\dfrac{14}{5};\\dfrac{16}{5}\\right]</span>",
   "<span class=\"tex\">\\left(\\dfrac{14}{5};\\dfrac{16}{5}\\right)</span>"
  ],
  "c": 2,
  "ex": "La correcta es (C). Radio <span class=\"tex\">\\frac15</span> y centro <span class=\"tex\">3</span>: abierto <span class=\"tex\">\\left(\\frac{14}5;\\frac{16}5\\right)</span>. En <span class=\"tex\">x=\\frac{16}5</span> es <span class=\"tex\">x-3=\\frac15</span> y queda <span class=\"tex\">\\sum\\frac{5^n}{n^3}\\cdot\\frac1{5^n}=\\sum\\frac1{n^3}</span> (serie <span class=\"tex\">p</span> con <span class=\"tex\">p=3</span>: converge). En <span class=\"tex\">x=\\frac{14}{5}</span> queda <span class=\"tex\">\\sum\\frac{(-1)^n}{n^3}</span>, que converge absolutamente. Entonces el intervalo es <span class=\"tex\">\\left[\\frac{14}{5};\\frac{16}{5}\\right]</span>. (A) excluye el extremo derecho, (B) excluye el izquierdo y (D) excluye los dos, pero en ambos extremos la serie converge."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 10 · ej. 3b</span>Sea la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{n+1}{5^n\\cdot\\sqrt n}(x-3)^n</span>. Determinar todos los <span class=\"tex\">x\\in\\mathbb{R}</span> para los cuales la serie es convergente. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">[-2;8)</span>",
   "<span class=\"tex\">(-2;8]</span>",
   "<span class=\"tex\">[-2;8]</span>",
   "<span class=\"tex\">(-2;8)</span>"
  ],
  "c": 3,
  "ex": "La correcta es (D). El radio es <span class=\"tex\">5</span> y el centro es <span class=\"tex\">3</span>: converge seguro en <span class=\"tex\">(-2;8)</span>. Extremos: en <span class=\"tex\">x=8</span> es <span class=\"tex\">x-3=5</span> y queda <span class=\"tex\">\\sum\\frac{n+1}{5^n\\sqrt n}\\cdot5^n=\\sum\\frac{n+1}{\\sqrt n}</span>; el término general <span class=\"tex\">\\frac{n+1}{\\sqrt n}\\to\\infty</span>, no tiende a <span class=\"tex\">0</span>, y la serie diverge. En <span class=\"tex\">x=-2</span> queda <span class=\"tex\">\\sum(-1)^n\\frac{n+1}{\\sqrt n}</span>, con términos que tampoco tienden a <span class=\"tex\">0</span>: diverge. Los dos extremos divergen y el intervalo es el abierto <span class=\"tex\">(-2;8)</span>. (A), (B) y (C) incluyen uno o los dos extremos."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 9 · ej. 2b</span>Sea la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{n+1}{5^n\\cdot\\sqrt n}(x-3)^n</span>. Determinar todos los <span class=\"tex\">x\\in\\mathbb{R}</span> para los cuales la serie es convergente. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">[-2;8]</span>",
   "<span class=\"tex\">(-2;8)</span>",
   "<span class=\"tex\">[-2;8)</span>",
   "<span class=\"tex\">(-2;8]</span>"
  ],
  "c": 1,
  "ex": "La correcta es (B). Es el mismo ejercicio con otro orden de opciones. Radio <span class=\"tex\">5</span> y centro <span class=\"tex\">3</span>: abierto <span class=\"tex\">(-2;8)</span>. En <span class=\"tex\">x=8</span> queda <span class=\"tex\">\\sum\\frac{n+1}{\\sqrt n}</span> y en <span class=\"tex\">x=-2</span> queda <span class=\"tex\">\\sum(-1)^n\\frac{n+1}{\\sqrt n}</span>: en los dos el término general no tiende a <span class=\"tex\">0</span> (crece como <span class=\"tex\">\\sqrt n</span>), así que ambas divergen. El intervalo es <span class=\"tex\">(-2;8)</span>. (A) incluye los dos extremos, (C) incluye <span class=\"tex\">-2</span> y (D) incluye <span class=\"tex\">8</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2025 · tema 1 · ej. 2</span>Hallar todos los valores de <span class=\"tex\">x\\in\\mathbb{R}</span> para los cuales la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{x^n\\cdot\\sqrt{3^n}}{4^n-1}</span> es convergente. <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "opts": [
   "<span class=\"tex\">x\\in\\left(-\\dfrac{4}{\\sqrt{3}};\\dfrac{4}{\\sqrt{3}}\\right)</span>",
   "<span class=\"tex\">x\\in\\left(-\\dfrac{4}{\\sqrt{3}};\\dfrac{4}{\\sqrt{3}}\\right]</span>",
   "<span class=\"tex\">x\\in[\\sqrt{3};4]</span>",
   "<span class=\"tex\">x\\in(\\sqrt{3};4)</span>"
  ],
  "c": 0,
  "ex": "La correcta es (A). Criterio de la raíz: <span class=\"tex\">\\sqrt[n]{\\left|\\frac{x^n\\sqrt{3^n}}{4^n-1}\\right|}=\\dfrac{|x|\\sqrt3}{\\sqrt[n]{4^n-1}}\\to\\dfrac{\\sqrt3}{4}|x|</span>, que es menor que <span class=\"tex\">1</span> si <span class=\"tex\">|x|&lt;\\frac4{\\sqrt3}</span>. Extremos: en <span class=\"tex\">x=\\pm\\frac{4}{\\sqrt3}</span> el valor absoluto del término es <span class=\"tex\">\\frac{4^n}{(\\sqrt3)^n}\\cdot\\frac{(\\sqrt3)^n}{4^n-1}=\\frac{4^n}{4^n-1}\\to1</span>, no tiende a <span class=\"tex\">0</span>, y la serie diverge en los dos. Entonces el intervalo es <span class=\"tex\">\\left(-\\frac4{\\sqrt3};\\frac4{\\sqrt3}\\right)</span>. (B) incluye el extremo derecho, que diverge. (C) y (D) son intervalos entre <span class=\"tex\">\\sqrt3</span> y <span class=\"tex\">4</span>: salen de mezclar los números de la fórmula, y además no son simétricos respecto del centro <span class=\"tex\">0</span> de una serie en potencias de <span class=\"tex\">x</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 1 · ej. 4</span>Todos los valores de <span class=\"tex\">x\\in\\mathbb{R}</span> para los cuales la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{n^2+1}{6n^2+3}\\left(\\dfrac{x-4}{5}\\right)^n</span> resulta convergente son: <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "opts": [
   "<span class=\"tex\">[-1;9]</span>",
   "<span class=\"tex\">(-5;5]</span>",
   "<span class=\"tex\">[-5;5)</span>",
   "<span class=\"tex\">(-1;9)</span>"
  ],
  "c": 3,
  "ex": "La correcta es (D). Criterio de la raíz: <span class=\"tex\">\\sqrt[n]{\\frac{n^2+1}{6n^2+3}}\\to1</span> (cociente de polinomios), así que <span class=\"tex\">L=\\left|\\frac{x-4}{5}\\right|&lt;1\\iff|x-4|&lt;5\\iff-1&lt;x&lt;9</span>. Extremos: si <span class=\"tex\">\\left|\\frac{x-4}{5}\\right|=1</span> el término es <span class=\"tex\">\\frac{n^2+1}{6n^2+3}\\cdot(\\pm1)^n</span> y <span class=\"tex\">\\frac{n^2+1}{6n^2+3}\\to\\frac16\\ne0</span>, entonces diverge en <span class=\"tex\">x=-1</span> y en <span class=\"tex\">x=9</span>. El intervalo es <span class=\"tex\">(-1;9)</span>. (A) incluye los dos extremos, que divergen. (B) y (C) son intervalos de centro <span class=\"tex\">0</span> y radio <span class=\"tex\">5</span>: se olvidaron del centro <span class=\"tex\">4</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 2 · ej. 3</span>Todos los valores de <span class=\"tex\">x\\in\\mathbb{R}</span> para los cuales la serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{n^2+1}{6n^2+3}\\left(\\dfrac{x-5}{6}\\right)^n</span> resulta convergente son: <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "opts": [
   "<span class=\"tex\">[-1;11]</span>",
   "<span class=\"tex\">(-1;11)</span>",
   "<span class=\"tex\">(-6;6]</span>",
   "<span class=\"tex\">[-6;6)</span>"
  ],
  "c": 1,
  "ex": "La correcta es (B). <span class=\"tex\">\\sqrt[n]{\\frac{n^2+1}{6n^2+3}}\\to1</span>, entonces <span class=\"tex\">L=\\left|\\frac{x-5}{6}\\right|&lt;1\\iff|x-5|&lt;6\\iff-1&lt;x&lt;11</span>. En los extremos <span class=\"tex\">x=-1</span> y <span class=\"tex\">x=11</span> el término tiene valor absoluto <span class=\"tex\">\\frac{n^2+1}{6n^2+3}\\to\\frac16\\neq0</span>, y la serie diverge. El intervalo es <span class=\"tex\">(-1;11)</span>. (A) incluye los extremos que divergen; (C) y (D) están centrados en <span class=\"tex\">0</span> con radio <span class=\"tex\">6</span>, y se olvidan de que el centro es <span class=\"tex\">5</span>."
 }
]);

registerReveals('analisis-segundo-parcial', '9', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 3 · ej. 4</span>Hallar la función <span class=\"tex\">f(x)=y</span> que satisface <span class=\"tex\">y'=5x^4y</span>, con <span class=\"tex\">f(1)=3e</span>: .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=3e^{x^5}</span>",
  "sol": "<b>Separar.</b> <span class=\"tex\">y'=5x^4y</span>; si <span class=\"tex\">y\\neq0</span>, <span class=\"tex\">\\dfrac{y'}{y}=5x^4</span>.\n<b>Integrar.</b> <span class=\"tex\">\\int\\frac{y'}{y}dx=\\int5x^4dx\\Rightarrow\\ln|y|=x^5+C</span>.\n<b>Despejar.</b> <span class=\"tex\">|y|=e^{C}e^{x^5}</span>, es decir <span class=\"tex\">y=k\\,e^{x^5}</span> con <span class=\"tex\">k</span> constante.\n<b>Condición inicial</b> <span class=\"tex\">f(1)=3e</span>: <span class=\"tex\">y(1)=k\\,e^{1}=3e\\Rightarrow k=3</span>. Entonces <span class=\"tex\">y=3e^{x^5}</span>.\n<b>Verificación.</b> <span class=\"tex\">y'=3e^{x^5}\\cdot5x^4=5x^4y</span>, y <span class=\"tex\">y(1)=3e</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 2 · ej. 4</span>Sea <span class=\"tex\">f</span> una función tal que <span class=\"tex\">f'(x)=5x^4f(x)</span> y <span class=\"tex\">f(0)=3</span>. Entonces <span class=\"tex\">f(x)</span> es .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f(x)=3e^{x^5}</span>",
  "sol": "<span class=\"tex\">f'(x)=5x^4f(x)</span> con <span class=\"tex\">f(0)=3</span>.\n<b>Separar e integrar.</b> <span class=\"tex\">\\dfrac{f'(x)}{f(x)}=5x^4\\Rightarrow\\ln|f(x)|=x^5+C\\Rightarrow f(x)=k\\,e^{x^5}</span>.\n<b>Condición inicial:</b> <span class=\"tex\">f(0)=k\\,e^{0}=k=3</span>. Entonces <span class=\"tex\">f(x)=3e^{x^5}</span>.\n<b>Verificación:</b> <span class=\"tex\">f'(x)=3e^{x^5}\\cdot5x^4=5x^4f(x)</span> y <span class=\"tex\">f(0)=3</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 1 · ej. 4</span>Sea <span class=\"tex\">f</span> una función tal que <span class=\"tex\">f'(x)=5x^4f(x)</span> y <span class=\"tex\">f(0)=2</span>. Entonces <span class=\"tex\">f(x)</span> es .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f(x)=2e^{x^5}</span>",
  "sol": "Mismo ejercicio con <span class=\"tex\">f(0)=2</span>. <span class=\"tex\">\\frac{f'}{f}=5x^4\\Rightarrow\\ln|f|=x^5+C\\Rightarrow f=k\\,e^{x^5}</span>. Con <span class=\"tex\">f(0)=k=2</span> queda <span class=\"tex\">f(x)=2e^{x^5}</span>. Verificación: <span class=\"tex\">f'=10x^4e^{x^5}=5x^4f</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 10 · ej. 1</span>Sea <span class=\"tex\">y=f(x)</span> una función derivable que satisface <span class=\"tex\">y'=2y</span> con condición inicial <span class=\"tex\">y(0)=e</span>. Entonces <span class=\"tex\">y(3)</span> es igual a: ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">e^7</span>",
  "sol": "<span class=\"tex\">y'=2y</span> con <span class=\"tex\">y(0)=e</span>. Se separa: <span class=\"tex\">\\frac{y'}{y}=2</span>. Se integra: <span class=\"tex\">\\ln|y|=2x+K</span>, y entonces <span class=\"tex\">y=C\\,e^{2x}</span>.\n<b>Condición inicial:</b> <span class=\"tex\">y(0)=C\\,e^{0}=C=e</span>. La función es <span class=\"tex\">y=e\\cdot e^{2x}=e^{2x+1}</span>.\n<b>Lo pedido:</b> <span class=\"tex\">y(3)=e^{2\\cdot3+1}=e^7</span>.\nVerificación: <span class=\"tex\">y'=2e^{2x+1}=2y</span> y <span class=\"tex\">y(0)=e</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 12/11/2024 · tema 9 · ej. 3</span>Sea <span class=\"tex\">y=f(x)</span> una función derivable que satisface <span class=\"tex\">y'=2y</span> con condición inicial <span class=\"tex\">y(0)=e</span>. Entonces <span class=\"tex\">y(3)</span> es igual a: ...... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">e^7</span>",
  "sol": "Mismo ejercicio que el del recuperatorio del 12/11/2024, tema 10. <span class=\"tex\">\\frac{y'}{y}=2</span> da <span class=\"tex\">\\ln|y|=2x+K</span>, o sea <span class=\"tex\">y=Ce^{2x}</span>. Con <span class=\"tex\">y(0)=e</span> queda <span class=\"tex\">C=e</span> y <span class=\"tex\">y=e^{2x+1}</span>. Entonces <span class=\"tex\">y(3)=e^{7}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 4 · ej. 2</span>Hallar una función <span class=\"tex\">f</span> que satisfaga: <span class=\"tex\">f'(x)=(6x+3)\\cdot f^{2/3}(x)</span> con <span class=\"tex\">f(0)=27</span>. <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">f=\\left(x^2+x+3\\right)^3</span>",
  "sol": "<span class=\"tex\">f'(x)=(6x+3)\\,f^{2/3}(x)</span> con <span class=\"tex\">f(0)=27</span>.\n<b>Separar.</b> <span class=\"tex\">\\dfrac{f'(x)}{f^{2/3}(x)}=6x+3</span>.\n<b>Integrar.</b> <span class=\"tex\">\\int f^{-2/3}f'\\,dx=3f^{1/3}</span> (se sumó <span class=\"tex\">1</span> al exponente: <span class=\"tex\">-\\frac23+1=\\frac13</span>, y se divide por <span class=\"tex\">\\frac13</span>). Del otro lado, <span class=\"tex\">\\int(6x+3)dx=3x^2+3x+C</span>. Entonces <span class=\"tex\">3f^{1/3}(x)=3x^2+3x+C</span>.\n<b>Condición inicial:</b> <span class=\"tex\">f(0)=27\\Rightarrow f^{1/3}(0)=3</span>, entonces <span class=\"tex\">3\\cdot3=C</span>, <span class=\"tex\">C=9</span>.\n<b>Despejar.</b> <span class=\"tex\">f^{1/3}=x^2+x+3</span>, es decir <span class=\"tex\">f(x)=(x^2+x+3)^3</span>.\n<b>Verificación.</b> <span class=\"tex\">f'=3(x^2+x+3)^2(2x+1)</span> y <span class=\"tex\">(6x+3)f^{2/3}=3(2x+1)(x^2+x+3)^2</span>: coinciden. Y <span class=\"tex\">f(0)=27</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 10 · ej. 4</span>Sea <span class=\"tex\">f</span> una función que satisface <span class=\"tex\">x^3\\cdot f'(x)=8\\cdot f^2(x)</span> y <span class=\"tex\">f(2)=\\dfrac{1}{3}</span>. Calcular <span class=\"tex\">f(4)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">f(4)=\\dfrac{4}{9}</span>",
  "sol": "<span class=\"tex\">x^3f'(x)=8f^2(x)</span> con <span class=\"tex\">f(2)=\\frac13</span>; se pide <span class=\"tex\">f(4)</span>.\n<b>Separar.</b> <span class=\"tex\">\\dfrac{f'(x)}{f^2(x)}=\\dfrac{8}{x^3}</span>.\n<b>Integrar.</b> <span class=\"tex\">\\int\\frac{f'}{f^2}dx=-\\frac{1}{f}</span> y <span class=\"tex\">\\int8x^{-3}dx=8\\cdot\\frac{x^{-2}}{-2}=-\\frac{4}{x^2}</span>. Entonces <span class=\"tex\">-\\dfrac1{f(x)}=-\\dfrac{4}{x^2}+C</span>.\n<b>Condición inicial.</b> En <span class=\"tex\">x=2</span>, <span class=\"tex\">f=\\frac13</span>: <span class=\"tex\">-3=-\\frac44+C=-1+C\\Rightarrow C=-2</span>.\n<b>Despejar.</b> <span class=\"tex\">\\dfrac1{f}=\\dfrac4{x^2}+2=\\dfrac{4+2x^2}{x^2}</span>, y entonces <span class=\"tex\">f(x)=\\dfrac{x^2}{4+2x^2}</span>.\n<b>Lo pedido.</b> <span class=\"tex\">f(4)=\\dfrac{16}{4+32}=\\dfrac{16}{36}=\\dfrac49</span>.\nVerificación: <span class=\"tex\">f'(x)=\\dfrac{2x(4+2x^2)-x^2\\cdot4x}{(4+2x^2)^2}=\\dfrac{8x}{(4+2x^2)^2}</span> y <span class=\"tex\">\\dfrac{8f^2}{x^3}=\\dfrac{8x^4}{x^3(4+2x^2)^2}=\\dfrac{8x}{(4+2x^2)^2}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 2do parcial del 11/2025 · tema 9 · ej. 3</span>Sea <span class=\"tex\">f</span> una función que satisface <span class=\"tex\">x^3\\cdot f'(x)=8\\cdot f^2(x)</span> y <span class=\"tex\">f(2)=\\dfrac{1}{3}</span>. Calcular <span class=\"tex\">f(4)=</span> ...... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">f(4)=\\dfrac{4}{9}</span>",
  "sol": "Mismo ejercicio que el del tema 10. <span class=\"tex\">\\frac{f'}{f^2}=\\frac8{x^3}</span> da <span class=\"tex\">-\\frac1f=-\\frac4{x^2}+C</span>. Con <span class=\"tex\">f(2)=\\frac13</span>: <span class=\"tex\">-3=-1+C</span>, entonces <span class=\"tex\">C=-2</span>. Despejando, <span class=\"tex\">f(x)=\\frac{x^2}{4+2x^2}</span> y <span class=\"tex\">f(4)=\\frac{16}{36}=\\frac49</span>."
 }
]);

registerReveals('analisis-segundo-parcial', '10', [
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 3 · ej. 1</span>Para hallar el área de la región comprendida entre los gráficos de <span class=\"tex\">f(x)=\\dfrac{x}{x^2+2}</span> y <span class=\"tex\">g(x)=\\dfrac{x}{x+14}</span> se debe calcular: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span><ul><li><span class=\"tex\">\\int_{-3}^{4}(g(x)-f(x))\\,dx</span></li><li><span class=\"tex\">\\int_{-3}^0(g(x)-f(x))\\,dx+\\int_0^4(f(x)-g(x))\\,dx</span></li><li><span class=\"tex\">\\int_{-3}^0(f(x)-g(x))\\,dx+\\int_0^4(g(x)-f(x))\\,dx</span></li><li><span class=\"tex\">\\int_{-2}^0(g(x)-f(x))\\,dx+\\int_0^{14}(f(x)-g(x))\\,dx</span></li></ul>",
  "ans": "<span class=\"tex\">\\int_{-3}^0(g(x)-f(x))\\,dx+\\int_0^4(f(x)-g(x))\\,dx</span>",
  "sol": "<b>Plantilla:</b> área entre dos curvas (sección 5). Con opciones, no hace falta calcular la integral, sólo los cortes y quién está arriba.\n<b>Cortes.</b> <span class=\"tex\">\\frac{x}{x^2+2}=\\frac{x}{x+14}\\iff x(x+14)=x(x^2+2)</span>. Una solución es <span class=\"tex\">x=0</span>. Si <span class=\"tex\">x\\neq0</span>: <span class=\"tex\">x+14=x^2+2\\iff x^2-x-12=0\\iff x=4</span> o <span class=\"tex\">x=-3</span>. Los cortes son <span class=\"tex\">-3</span>, <span class=\"tex\">0</span> y <span class=\"tex\">4</span>.\n<b>Quién está arriba.</b> En <span class=\"tex\">(-3,0)</span>, con <span class=\"tex\">x=-1</span>: <span class=\"tex\">f=-\\frac13</span> y <span class=\"tex\">g=-\\frac1{13}</span>, así que <span class=\"tex\">g&gt;f</span>. En <span class=\"tex\">(0,4)</span>, con <span class=\"tex\">x=1</span>: <span class=\"tex\">f=\\frac13</span> y <span class=\"tex\">g=\\frac1{15}</span>, así que <span class=\"tex\">f&gt;g</span>.\n<b>Área</b> <span class=\"tex\">=\\int_{-3}^0(g-f)\\,dx+\\int_0^4(f-g)\\,dx</span>. Es la opción cuyo primer tramo es <span class=\"tex\">\\int_{-3}^0(g(x)-f(x))dx</span> y el segundo <span class=\"tex\">\\int_0^4(f(x)-g(x))dx</span>. Las otras fallan porque tienen el orden de las funciones al revés, usan <span class=\"tex\">-2</span> y <span class=\"tex\">14</span> como límites (que no son cortes) o toman <span class=\"tex\">g-f</span> en todo <span class=\"tex\">[-3,4]</span> (resta área en <span class=\"tex\">(0,4)</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 3 · ej. 2</span>Hallar una función <span class=\"tex\">f</span> que satisfaga: <span class=\"tex\">f'(x)=(18x+2)\\cdot f^{2/3}(x)</span> con <span class=\"tex\">f(0)=8</span>. <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">f=\\left(3x^2+\\dfrac{2}{3}x+2\\right)^3</span>",
  "sol": "<b>Plantilla:</b> ecuación diferencial de variables separables con condición inicial (sección 9).\n<b>Separar.</b> <span class=\"tex\">f'(x)=(18x+2)\\,f^{2/3}(x)\\Rightarrow\\dfrac{f'(x)}{f^{2/3}(x)}=18x+2</span>.\n<b>Integrar.</b> A la izquierda, <span class=\"tex\">\\int f^{-2/3}f'\\,dx=3f^{1/3}</span>; a la derecha, <span class=\"tex\">\\int(18x+2)dx=9x^2+2x+C</span>. Entonces <span class=\"tex\">3f^{1/3}(x)=9x^2+2x+C</span>.\n<b>Condición inicial.</b> <span class=\"tex\">f(0)=8\\Rightarrow f^{1/3}(0)=2</span>, así que <span class=\"tex\">3\\cdot2=C</span> y <span class=\"tex\">C=6</span>.\n<b>Despejar.</b> <span class=\"tex\">f^{1/3}=3x^2+\\frac23x+2</span>, es decir <span class=\"tex\">f(x)=\\left(3x^2+\\frac23x+2\\right)^3</span>.\n<b>Verificación.</b> <span class=\"tex\">f'=3\\left(3x^2+\\frac23x+2\\right)^2\\left(6x+\\frac23\\right)=(18x+2)\\left(3x^2+\\frac23x+2\\right)^2=(18x+2)f^{2/3}</span>, y <span class=\"tex\">f(0)=2^3=8</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 3 · ej. 3a</span>Calcular la siguiente primitiva: <span class=\"tex\">\\int\\dfrac{x}{x^2+2}\\,dx=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{1}{2}\\ln(x^2+2)+C</span>",
  "sol": "<b>Plantilla:</b> sustitución (sección 2). El numerador <span class=\"tex\">x</span> es, salvo un factor, la derivada de <span class=\"tex\">x^2+2</span>.\nCon <span class=\"tex\">u=x^2+2</span> es <span class=\"tex\">du=2x\\,dx</span>, o sea <span class=\"tex\">x\\,dx=\\frac{du}{2}</span>. Entonces <span class=\"tex\">\\int\\frac{x}{x^2+2}dx=\\frac12\\int\\frac{du}{u}=\\frac12\\ln|u|+C=\\frac12\\ln(x^2+2)+C</span>. Control: <span class=\"tex\">\\left(\\frac12\\ln(x^2+2)\\right)'=\\frac12\\cdot\\frac{2x}{x^2+2}=\\frac{x}{x^2+2}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 3 · ej. 3b</span>Calcular la siguiente primitiva: <span class=\"tex\">\\int x\\cdot\\cos(3x)\\,dx=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\dfrac{1}{3}x\\operatorname{sen}(3x)+\\dfrac{1}{9}\\cos(3x)+C</span>",
  "sol": "<b>Plantilla:</b> partes con un polinomio por una trigonométrica (sección 2).\n<span class=\"tex\">u=x</span> (<span class=\"tex\">du=dx</span>) y <span class=\"tex\">dv=\\cos(3x)\\,dx</span> (<span class=\"tex\">v=\\frac13\\operatorname{sen}(3x)</span>). Entonces <span class=\"tex\">\\int x\\cos(3x)dx=\\frac13x\\operatorname{sen}(3x)-\\int\\frac13\\operatorname{sen}(3x)dx</span>. Como <span class=\"tex\">\\int\\operatorname{sen}(3x)dx=-\\frac13\\cos(3x)</span>, el segundo término es <span class=\"tex\">+\\frac19\\cos(3x)</span>. Resultado: <span class=\"tex\">\\frac13x\\operatorname{sen}(3x)+\\frac19\\cos(3x)+C</span>. Control: derivando, <span class=\"tex\">\\frac13\\operatorname{sen}(3x)+x\\cos(3x)-\\frac13\\operatorname{sen}(3x)=x\\cos(3x)</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 3 · ej. 4</span>Si la integral <span class=\"tex\">\\int_0^8 f(x)\\,dx=18</span>, entonces la integral <span class=\"tex\">\\int_0^2 x^2f(x^3)\\,dx</span> vale: ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">6</span>",
  "sol": "<b>Plantilla:</b> sustitución en integral definida con <span class=\"tex\">f</span> desconocida (sección 3).\n<span class=\"tex\">u=x^3</span>, <span class=\"tex\">du=3x^2dx</span>, entonces <span class=\"tex\">x^2dx=\\frac{du}{3}</span>. Límites: <span class=\"tex\">x=0\\to u=0</span> y <span class=\"tex\">x=2\\to u=8</span>. Entonces <span class=\"tex\">\\int_0^2x^2f(x^3)\\,dx=\\frac13\\int_0^8f(u)\\,du=\\frac13\\cdot18=6</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 3 · ej. 5a</span>Sean <span class=\"tex\">f</span> una función cuyo polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x_0=0</span> es <span class=\"tex\">P(x)=6x+x^2</span> y <span class=\"tex\">g(x)=f(5x)-4f'(x)</span>. Calcular <span class=\"tex\">g'(0)</span>: ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">22</span>",
  "sol": "<b>Plantilla:</b> datos de un polinomio de Taylor (sección 6).\n<b>Datos de <span class=\"tex\">f</span></b> (centro <span class=\"tex\">0</span>, <span class=\"tex\">P(x)=6x+x^2</span>): <span class=\"tex\">f(0)=P(0)=0</span>, <span class=\"tex\">f'(0)=P'(0)=6</span> (porque <span class=\"tex\">P'=6+2x</span>) y <span class=\"tex\">f''(0)=P''(0)=2</span>.\n<b>Derivar <span class=\"tex\">g(x)=f(5x)-4f'(x)</span>:</b> <span class=\"tex\">g'(x)=5f'(5x)-4f''(x)</span> (cadena en el primer término).\n<b>Evaluar en <span class=\"tex\">0</span>:</b> <span class=\"tex\">g'(0)=5f'(0)-4f''(0)=5\\cdot6-4\\cdot2=30-8=22</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 3 · ej. 5b</span>Sean <span class=\"tex\">f</span> una función cuyo polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x_0=0</span> es <span class=\"tex\">P(x)=6x+x^2</span> y <span class=\"tex\">g(x)=f(5x)-4f'(x)</span>. Hallar el polinomio de Taylor de la función <span class=\"tex\">g(x)</span> de orden 1 centrado en <span class=\"tex\">x_0=0</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">q(x)=-24+22x</span>",
  "sol": "Polinomio de orden 1 de <span class=\"tex\">g</span> en <span class=\"tex\">x_0=0</span>: <span class=\"tex\">q(x)=g(0)+g'(0)\\,x</span>. <span class=\"tex\">g(0)=f(0)-4f'(0)=0-4\\cdot6=-24</span> y <span class=\"tex\">g'(0)=22</span> (inciso anterior). Entonces <span class=\"tex\">q(x)=-24+22x</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 04/11/2025 · tema 3 · ej. 6</span>Calcular <span class=\"tex\">\\sum_{k=0}^{\\infty}\\dfrac{8\\cdot 2^{2k+1}+63-32^{\\frac{2k}{5}}}{4^{3k+2}}=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">5</span>",
  "sol": "<b>Plantilla:</b> suma de series geométricas reduciendo a la misma base (sección 7).\n<b>Numerador.</b> <span class=\"tex\">8\\cdot2^{2k+1}=16\\cdot4^k</span> y <span class=\"tex\">32^{2k/5}=(2^5)^{2k/5}=2^{2k}=4^k</span>. Entonces el numerador es <span class=\"tex\">16\\cdot4^k+63-4^k=15\\cdot4^k+63</span>.\n<b>Denominador.</b> <span class=\"tex\">4^{3k+2}=16\\cdot64^k</span>.\n<b>Dividir:</b> <span class=\"tex\">\\dfrac{15\\cdot4^k+63}{16\\cdot64^k}=\\dfrac{15}{16}\\left(\\dfrac1{16}\\right)^k+\\dfrac{63}{16}\\left(\\dfrac1{64}\\right)^k</span>.\n<b>Sumar</b> desde <span class=\"tex\">k=0</span> con <span class=\"tex\">\\frac{1}{1-r}</span>: <span class=\"tex\">\\dfrac{15}{16}\\cdot\\dfrac{1}{1-\\frac1{16}}=\\dfrac{15}{16}\\cdot\\dfrac{16}{15}=1</span> y <span class=\"tex\">\\dfrac{63}{16}\\cdot\\dfrac1{1-\\frac1{64}}=\\dfrac{63}{16}\\cdot\\dfrac{64}{63}=4</span>. Total: <span class=\"tex\">1+4=5</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 4 · ej. 1a</span>Sea <span class=\"tex\">P(x)=4-5(x-1)+(x-1)^2</span> el polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x=1</span> de una función <span class=\"tex\">f</span>. Sea <span class=\"tex\">g(x)=2x+\\int_1^x t^2f(t)\\,dt</span>. Calcular <span class=\"tex\">g'(1)=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">6</span>",
  "sol": "<b>Plantilla:</b> teorema fundamental con un dato de Taylor (sección 4).\n<span class=\"tex\">g(x)=2x+\\int_1^xt^2f(t)\\,dt</span>. Por el teorema fundamental, <span class=\"tex\">g'(x)=2+x^2f(x)</span>, entonces <span class=\"tex\">g'(1)=2+f(1)</span>.\nEl polinomio de Taylor de <span class=\"tex\">f</span> en <span class=\"tex\">x=1</span> es <span class=\"tex\">P(x)=4-5(x-1)+(x-1)^2</span>, así que <span class=\"tex\">f(1)=P(1)=4</span>. Entonces <span class=\"tex\">g'(1)=2+4=6</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 4 · ej. 1b</span>Sea <span class=\"tex\">P(x)=4-5(x-1)+(x-1)^2</span> el polinomio de Taylor de orden 2 centrado en <span class=\"tex\">x=1</span> de una función <span class=\"tex\">f</span>. Sea <span class=\"tex\">g(x)=2x+\\int_1^x t^2f(t)\\,dt</span>. Hallar el polinomio de Taylor de orden 2 de la función <span class=\"tex\">g</span> centrado en <span class=\"tex\">x=1</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">Q(x)=2+6(x-1)+\\dfrac{3}{2}(x-1)^2</span>",
  "sol": "<b>Plantilla:</b> Taylor de una función definida con integral (sección 6).\n<span class=\"tex\">Q(x)=g(1)+g'(1)(x-1)+\\frac{g''(1)}{2}(x-1)^2</span>.\n<span class=\"tex\">g(1)=2\\cdot1+\\int_1^1t^2f(t)\\,dt=2</span>. <span class=\"tex\">g'(1)=6</span> (inciso anterior).\n<span class=\"tex\">g'(x)=2+x^2f(x)\\Rightarrow g''(x)=2xf(x)+x^2f'(x)</span>, entonces <span class=\"tex\">g''(1)=2f(1)+f'(1)</span>. De <span class=\"tex\">P(x)=4-5(x-1)+(x-1)^2</span>: <span class=\"tex\">f(1)=4</span> y <span class=\"tex\">f'(1)=P'(1)=-5</span> (porque <span class=\"tex\">P'(x)=-5+2(x-1)</span>). Entonces <span class=\"tex\">g''(1)=2\\cdot4-5=3</span>.\nPolinomio: <span class=\"tex\">Q(x)=2+6(x-1)+\\frac32(x-1)^2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 4 · ej. 2</span>Calcular <span class=\"tex\">\\int\\dfrac{5x-13}{x^2-x-12}\\,dx</span> .......... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">4\\ln|x+3|+\\ln|x-4|+C</span>",
  "sol": "<b>Plantilla:</b> fracciones simples (sección 2).\n<b>Factorizar.</b> <span class=\"tex\">x^2-x-12=(x+3)(x-4)</span>. El numerador tiene grado 1 y el denominador grado 2.\n<b>Descomponer.</b> <span class=\"tex\">\\frac{5x-13}{(x+3)(x-4)}=\\frac{A}{x+3}+\\frac{B}{x-4}</span>, o sea <span class=\"tex\">5x-13=A(x-4)+B(x+3)</span>.\n<b>Coeficientes.</b> Con <span class=\"tex\">x=4</span>: <span class=\"tex\">7=7B\\Rightarrow B=1</span>. Con <span class=\"tex\">x=-3</span>: <span class=\"tex\">-28=-7A\\Rightarrow A=4</span>. Control: <span class=\"tex\">A+B=5</span>, que es el coeficiente de <span class=\"tex\">x</span> del numerador.\n<b>Integrar.</b> <span class=\"tex\">4\\int\\frac{dx}{x+3}+\\int\\frac{dx}{x-4}=4\\ln|x+3|+\\ln|x-4|+C</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 4 · ej. 3</span>Para determinar el área encerrada por los gráficos de las funciones <span class=\"tex\">f(x)=e^{5x}</span>, <span class=\"tex\">h(x)=e^{-20}</span> y <span class=\"tex\">g(x)=e^{-5x}</span> se debe calcular: <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span><ul><li><span class=\"tex\">\\int_0^{20}(e^0-e^{-20})\\,dx</span></li><li><span class=\"tex\">\\int_{-5}^{0}(e^{-5x}-e^{-20})\\,dx+\\int_0^5(e^{5x}-e^{-20})\\,dx</span></li><li><span class=\"tex\">2\\int_0^4(e^{-5x}-e^{-20})\\,dx</span></li><li><span class=\"tex\">\\int_{-4}^{4}(e^{5x}-e^{-20}-e^{-5x})\\,dx</span></li></ul>",
  "ans": "<span class=\"tex\">2\\int_0^4(e^{-5x}-e^{-20})\\,dx</span>",
  "sol": "<b>Plantilla:</b> área entre tres curvas con simetría (sección 5).\n<b>Cortes.</b> <span class=\"tex\">e^{5x}=e^{-20}\\iff x=-4</span>; <span class=\"tex\">e^{-5x}=e^{-20}\\iff x=4</span>; <span class=\"tex\">e^{5x}=e^{-5x}\\iff x=0</span>.\n<b>La región.</b> Es un triángulo curvo con base en <span class=\"tex\">y=e^{-20}</span>, de <span class=\"tex\">x=-4</span> a <span class=\"tex\">x=4</span>, y por arriba la menor de las dos curvas: <span class=\"tex\">e^{5x}</span> para <span class=\"tex\">x\\in(-4,0)</span> y <span class=\"tex\">e^{-5x}</span> para <span class=\"tex\">x\\in(0,4)</span>. Entonces el área es <span class=\"tex\">\\int_{-4}^0(e^{5x}-e^{-20})dx+\\int_0^4(e^{-5x}-e^{-20})dx</span>.\n<b>Simetría.</b> Con <span class=\"tex\">y=-x</span>, la primera integral pasa a ser <span class=\"tex\">\\int_0^4(e^{-5y}-e^{-20})dy</span>, igual a la segunda. El área es <span class=\"tex\">2\\int_0^4(e^{-5x}-e^{-20})\\,dx</span>, que es la opción que tiene el factor <span class=\"tex\">2</span>. Las demás fallan: una usa <span class=\"tex\">20</span> como límite, otra usa <span class=\"tex\">\\pm5</span> (el coeficiente del exponente, no los cortes) y la última suma las tres funciones en una sola integral (daría un valor negativo)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 4 · ej. 4</span>Hallar la función <span class=\"tex\">f(x)=y</span> que satisface <span class=\"tex\">y'=5x^4y</span>, con <span class=\"tex\">f(1)=5e</span>: .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=5e^{x^5}</span>",
  "sol": "<b>Plantilla:</b> ecuación diferencial de variables separables (sección 9).\n<b>Separar.</b> <span class=\"tex\">y'=5x^4y\\Rightarrow\\dfrac{y'}{y}=5x^4</span>.\n<b>Integrar.</b> <span class=\"tex\">\\ln|y|=x^5+C\\Rightarrow y=k\\,e^{x^5}</span> con <span class=\"tex\">k=\\pm e^C</span>.\n<b>Condición inicial</b> <span class=\"tex\">f(1)=5e</span>: <span class=\"tex\">k\\,e^{1}=5e\\Rightarrow k=5</span>.\nSolución: <span class=\"tex\">y=5e^{x^5}</span>. Verificación: <span class=\"tex\">y'=5e^{x^5}\\cdot5x^4=5x^4y</span> y <span class=\"tex\">y(1)=5e</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 4 · ej. 5</span>Sea <span class=\"tex\">f</span> una función con derivada continua. La integral <span class=\"tex\">\\int_1^{e^2}\\dfrac{f'(\\ln(t))}{t}\\,dt</span> es igual a: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span><ul><li><span class=\"tex\">f(e^2)-f(1)</span></li><li><span class=\"tex\">f(2)-f(0)</span></li><li><span class=\"tex\">\\dfrac{f(2)}{e^2}-f(0)</span></li><li><span class=\"tex\">\\dfrac{f(2)}{e^2}</span></li></ul>",
  "ans": "<span class=\"tex\">f(2)-f(0)</span>",
  "sol": "<b>Plantilla:</b> sustitución en integral definida con <span class=\"tex\">f</span> desconocida (sección 3).\n<span class=\"tex\">u=\\ln t</span>, <span class=\"tex\">du=\\frac1t\\,dt</span> (es justo el factor que acompaña a <span class=\"tex\">f'(\\ln t)</span>). Límites: <span class=\"tex\">t=1\\to u=0</span> y <span class=\"tex\">t=e^2\\to u=2</span>.\n<span class=\"tex\">\\int_1^{e^2}\\frac{f'(\\ln t)}{t}dt=\\int_0^2f'(u)\\,du=f(2)-f(0)</span> por Barrow. Es la opción <span class=\"tex\">f(2)-f(0)</span>. Las opciones con <span class=\"tex\">f(e^2)-f(1)</span> no cambiaron el argumento a <span class=\"tex\">u</span>, y las que dividen por <span class=\"tex\">e^2</span> tratan al <span class=\"tex\">\\frac1t</span> como una constante, cuando es el <span class=\"tex\">du</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 2do parcial del 10/06/2024 · tema 4 · ej. 6</span>La serie <span class=\"tex\">\\sum_{n=1}^{\\infty}\\dfrac{2^{2n}+3^{n+2}}{7^n}</span> converge a: .......... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">\\dfrac{97}{12}</span>",
  "sol": "<b>Plantilla:</b> suma de dos series geométricas (sección 7).\n<b>Separar potencias.</b> <span class=\"tex\">2^{2n}=4^n</span> y <span class=\"tex\">3^{n+2}=9\\cdot3^n</span>. Entonces <span class=\"tex\">\\frac{2^{2n}+3^{n+2}}{7^n}=\\left(\\frac47\\right)^n+9\\left(\\frac37\\right)^n</span>.\n<b>Sumar</b> desde <span class=\"tex\">n=1</span> con <span class=\"tex\">\\frac{r}{1-r}</span> (las razones <span class=\"tex\">\\frac47</span> y <span class=\"tex\">\\frac37</span> son menores que 1): <span class=\"tex\">\\frac{4/7}{3/7}=\\frac43</span> y <span class=\"tex\">9\\cdot\\frac{3/7}{4/7}=9\\cdot\\frac34=\\frac{27}{4}</span>.\n<b>Total:</b> <span class=\"tex\">\\frac43+\\frac{27}{4}=\\frac{16}{12}+\\frac{81}{12}=\\frac{97}{12}</span>."
 }
]);

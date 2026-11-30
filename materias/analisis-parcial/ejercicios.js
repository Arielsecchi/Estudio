registerReveals('analisis-parcial', '2', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 07/05/2024 · tema 2 · ej. 1a</span>Sea la función <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\ln(1+x^2)}{e^{x^2}-1} &amp; x\\neq 0\\\\ 4a-15 &amp; x=0\\end{cases}</span>. Calcular <span class=\"tex\">\\lim_{x\\to 0}f(x)=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">1</span>",
  "sol": "Reemplazo <span class=\"tex\">x=0</span>: <span class=\"tex\">\\ln(1+0)=0</span> y <span class=\"tex\">e^{0}-1=0</span>, es una indeterminación <span class=\"tex\">\\frac{0}{0}</span>, así que puedo usar L'Hôpital.<br>\nDerivo numerador y denominador por separado: <span class=\"tex\">\\big(\\ln(1+x^2)\\big)'=\\frac{2x}{1+x^2}</span> y <span class=\"tex\">\\big(e^{x^2}-1\\big)'=2x\\,e^{x^2}</span>.\n<div class=\"tex\">\\lim_{x\\to0}\\frac{\\frac{2x}{1+x^2}}{2x\\,e^{x^2}}=\\lim_{x\\to0}\\frac{1}{(1+x^2)\\,e^{x^2}}=\\frac{1}{1\\cdot1}=1.</div>\nCancelé el factor <span class=\"tex\">2x</span> antes de reemplazar: si no, vuelve a dar <span class=\"tex\">\\frac{0}{0}</span>.<br>\nCon los notables da lo mismo: <span class=\"tex\">\\ln(1+u)\\approx u</span> y <span class=\"tex\">e^u-1\\approx u</span> con <span class=\"tex\">u=x^2</span>, y el cociente queda <span class=\"tex\">\\frac{x^2}{x^2}=1</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 3 · ej. 1</span>Determinar todos los valores de <span class=\"tex\">a\\in\\mathbb{R}</span> tales que <span class=\"tex\">\\lim_{x\\to 0}\\dfrac{1-\\cos(ax)}{4x^2}=2</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=4</span> o <span class=\"tex\">a=-4</span>",
  "sol": "Primero descarto <span class=\"tex\">a=0</span>: el numerador sería <span class=\"tex\">1-\\cos0=0</span> para todo <span class=\"tex\">x</span> y el límite valdría <span class=\"tex\">0\\neq2</span>. Entonces <span class=\"tex\">a\\neq0</span>.<br>\nReemplazo <span class=\"tex\">x=0</span>: <span class=\"tex\">1-\\cos0=0</span> y <span class=\"tex\">4\\cdot0^2=0</span>, es <span class=\"tex\">\\frac{0}{0}</span>. Aplico L'Hôpital: <span class=\"tex\">(1-\\cos(ax))'=a\\operatorname{sen}(ax)</span> y <span class=\"tex\">(4x^2)'=8x</span>.\n<div class=\"tex\">\\lim_{x\\to0}\\frac{1-\\cos(ax)}{4x^2}\\overset{LH}{=}\\lim_{x\\to0}\\frac{a\\operatorname{sen}(ax)}{8x}.</div>\nSigue siendo <span class=\"tex\">\\frac{0}{0}</span> (con <span class=\"tex\">a\\neq0</span>), aplico L'Hôpital otra vez: <span class=\"tex\">(a\\operatorname{sen}(ax))'=a^2\\cos(ax)</span> y <span class=\"tex\">(8x)'=8</span>.\n<div class=\"tex\">\\lim_{x\\to0}\\frac{a^2\\cos(ax)}{8}=\\frac{a^2}{8}.</div>\nIgualo al valor pedido: <span class=\"tex\">\\frac{a^2}{8}=2\\Rightarrow a^2=16\\Rightarrow a=4</span> o <span class=\"tex\">a=-4</span>. Los dos valores sirven porque <span class=\"tex\">a</span> aparece al cuadrado, y el enunciado pide todos."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 4 · ej. 1</span>Determinar el valor de la expresión <span class=\"tex\">\\dfrac{b}{a}</span> sabiendo que <span class=\"tex\">\\lim_{x\\to-1}\\dfrac{a\\ln(2+x)}{\\operatorname{sen}(\\ln(2+x)^b)}=-3</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\frac{b}{a}=-\\frac{1}{3}</span>",
  "sol": "La cátedra lee el denominador como <span class=\"tex\">\\operatorname{sen}\\big(b\\ln(2+x)\\big)</span> (es decir <span class=\"tex\">\\operatorname{sen}(\\ln((2+x)^b))</span>) y resuelve así.<br>\nCuando <span class=\"tex\">x\\to-1</span>: <span class=\"tex\">\\ln(2+x)\\to\\ln1=0</span>, entonces numerador <span class=\"tex\">a\\ln(2+x)\\to0</span> y denominador <span class=\"tex\">\\operatorname{sen}(b\\ln(2+x))\\to0</span>. Es <span class=\"tex\">\\frac{0}{0}</span> (con <span class=\"tex\">b\\neq0</span>).<br>\nAplico L'Hôpital. Derivada del numerador: <span class=\"tex\">\\frac{a}{2+x}</span>. Derivada del denominador: <span class=\"tex\">\\cos\\big(b\\ln(2+x)\\big)\\cdot\\frac{b}{2+x}</span>.\n<div class=\"tex\">\\lim_{x\\to-1}\\frac{\\frac{a}{2+x}}{\\cos\\big(b\\ln(2+x)\\big)\\frac{b}{2+x}}=\\lim_{x\\to-1}\\frac{a}{b\\cos\\big(b\\ln(2+x)\\big)}=\\frac{a}{b\\cos0}=\\frac{a}{b}.</div>\nEl enunciado dice que el límite vale <span class=\"tex\">-3</span>, entonces <span class=\"tex\">\\frac{a}{b}=-3</span> y lo pedido es el inverso: <span class=\"tex\">\\frac{b}{a}=-\\frac{1}{3}</span>.<br>\nNota: si se lee literalmente <span class=\"tex\">\\operatorname{sen}\\big((\\ln(2+x))^b\\big)</span>, el límite sólo es finito y no nulo con <span class=\"tex\">b=1</span>, y da <span class=\"tex\">a=-3</span>, o sea el mismo <span class=\"tex\">\\frac{b}{a}=-\\frac13</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 5 · ej. 2a</span>Dada <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{1}{x+2}-\\dfrac{1}{e^{x+2}-1} &amp; x\\neq -2\\\\ 2a+3 &amp; x=-2\\end{cases}</span>. Calcular <span class=\"tex\">\\lim_{x\\to-2}f(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\frac{1}{2}</span>",
  "sol": "Con <span class=\"tex\">t=x+2</span> el límite es <span class=\"tex\">t\\to0</span> de <span class=\"tex\">\\frac{1}{t}-\\frac{1}{e^{t}-1}</span>, que es <span class=\"tex\">\\infty-\\infty</span>. Lo paso a una sola fracción:\n<div class=\"tex\">\\frac{1}{t}-\\frac{1}{e^{t}-1}=\\frac{e^{t}-1-t}{t\\,(e^{t}-1)}.</div>\nAhora es <span class=\"tex\">\\frac{0}{0}</span>. L'Hôpital: el numerador deriva a <span class=\"tex\">e^{t}-1</span> y el denominador a <span class=\"tex\">(e^{t}-1)+t\\,e^{t}</span> (regla del producto).\n<div class=\"tex\">\\lim_{t\\to0}\\frac{e^{t}-1}{(e^{t}-1)+t\\,e^{t}}</div>\nSigue siendo <span class=\"tex\">\\frac{0}{0}</span>. L'Hôpital otra vez: numerador <span class=\"tex\">e^{t}</span>, denominador <span class=\"tex\">e^{t}+e^{t}+t\\,e^{t}</span>.\n<div class=\"tex\">\\lim_{t\\to0}\\frac{e^{t}}{2e^{t}+t\\,e^{t}}=\\frac{1}{2+0}=\\frac12.</div>\nEste valor es el que después se usa para la continuidad (<span class=\"tex\">2a+3=\\frac12</span>, sección 4)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 12/11/2024 · tema 7 · ej. 5</span>Sea <span class=\"tex\">f:D\\to\\mathbb{R}</span> una función derivable. Sabiendo que la recta tangente al gráfico de <span class=\"tex\">f</span> en <span class=\"tex\">x=1</span> es <span class=\"tex\">y=3x+2</span>, calcular: <span class=\"tex\">\\lim_{x\\to 1}\\dfrac{f(4x-3)-5}{x^2-1}=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">6</span>",
  "sol": "La recta tangente en <span class=\"tex\">x=1</span> es <span class=\"tex\">y=3x+2</span>. De ahí salen dos datos: la pendiente es <span class=\"tex\">f'(1)=3</span> y el punto de tangencia es <span class=\"tex\">f(1)=3\\cdot1+2=5</span>.<br>\nReemplazo <span class=\"tex\">x=1</span> en el límite: <span class=\"tex\">f(4\\cdot1-3)-5=f(1)-5=0</span> y <span class=\"tex\">1^2-1=0</span>. Es <span class=\"tex\">\\frac{0}{0}</span>.<br>\nAplico L'Hôpital. Derivada del numerador (regla de la cadena): <span class=\"tex\">\\big(f(4x-3)-5\\big)'=4f'(4x-3)</span>. Derivada del denominador: <span class=\"tex\">2x</span>.\n<div class=\"tex\">\\lim_{x\\to1}\\frac{4f'(4x-3)}{2x}=\\frac{4f'(1)}{2}=\\frac{4\\cdot3}{2}=6.</div>\nObservación: como el enunciado sólo asegura que <span class=\"tex\">f</span> es derivable (y la derivada puede no ser continua), una forma más segura es escribir <span class=\"tex\">\\frac{f(4x-3)-f(1)}{x^2-1}=\\frac{f(4x-3)-f(1)}{4(x-1)}\\cdot\\frac{4}{x+1}</span>. El primer factor tiende a <span class=\"tex\">f'(1)=3</span> y el segundo a <span class=\"tex\">2</span>, y da el mismo <span class=\"tex\">6</span>."
 }
]);

registerReveals('analisis-parcial', '3', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 07/05/2024 · tema 2 · ej. 2</span>Sea la función <span class=\"tex\">f:D\\longrightarrow\\mathbb{R}</span> dada por <span class=\"tex\">f(x)=\\left(\\dfrac{x^2-1}{x^2-5}\\right)^{2x^2+1}</span>. Calcular <span class=\"tex\">\\lim_{x\\to+\\infty}f(x)=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">e^8</span>",
  "sol": "Reemplazo: la base <span class=\"tex\">\\frac{x^2-1}{x^2-5}\\to1</span> y el exponente <span class=\"tex\">2x^2+1\\to+\\infty</span>. Es <span class=\"tex\">1^\\infty</span>.<br>\nEscribo la base como <span class=\"tex\">1+h</span>: <span class=\"tex\">\\frac{x^2-1}{x^2-5}=1+\\frac{(x^2-1)-(x^2-5)}{x^2-5}=1+\\frac{4}{x^2-5}</span>, o sea <span class=\"tex\">h(x)=\\frac{4}{x^2-5}\\to0</span>.<br>\nEl límite es <span class=\"tex\">e</span> elevado a <span class=\"tex\">h\\cdot(\\text{exponente})</span>:\n<div class=\"tex\">\\lim_{x\\to+\\infty}\\frac{4}{x^2-5}\\,(2x^2+1)=\\lim_{x\\to+\\infty}\\frac{8x^2+4}{x^2-5}=8</div>\n(cociente de polinomios del mismo grado: cociente de los coeficientes principales). Entonces el límite es <span class=\"tex\">e^{8}</span>.<br>\nEn el tema 1 la función es <span class=\"tex\">\\left(\\frac{x^2-1}{x^2-3}\\right)^{3x^2+1}</span>: la base es <span class=\"tex\">1+\\frac{2}{x^2-3}</span> y <span class=\"tex\">\\frac{2(3x^2+1)}{x^2-3}\\to6</span>, o sea <span class=\"tex\">e^6</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 14/06/2024 · tema 7 · ej. 3</span>Sea <span class=\"tex\">f(x)=\\left(\\dfrac{2x+1}{2x-5}\\right)^x</span>. Calcular <span class=\"tex\">\\lim_{x\\to+\\infty}f(x)</span>: .......... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">e^3</span>",
  "sol": "Reemplazo: <span class=\"tex\">\\frac{2x+1}{2x-5}\\to1</span> y el exponente <span class=\"tex\">x\\to+\\infty</span>. Es <span class=\"tex\">1^\\infty</span>.<br>\nBase: <span class=\"tex\">\\frac{2x+1}{2x-5}=1+\\frac{(2x+1)-(2x-5)}{2x-5}=1+\\frac{6}{2x-5}</span>.<br>\nExponente de <span class=\"tex\">e</span>: <span class=\"tex\">\\lim_{x\\to+\\infty}\\frac{6}{2x-5}\\cdot x=\\lim_{x\\to+\\infty}\\frac{6x}{2x-5}=\\frac{6}{2}=3</span>.<br>\nEl límite vale <span class=\"tex\">e^{3}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 5 · ej. 1</span>El valor de <span class=\"tex\">a\\in\\mathbb{R}</span> tal que <span class=\"tex\">\\lim_{x\\to+\\infty}\\left(\\dfrac{x^2+a}{x^2-6}\\right)^{2x^2+1}=e^{6}</span> es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=-3</span>",
  "sol": "La base <span class=\"tex\">\\frac{x^2+a}{x^2-6}\\to1</span> para cualquier <span class=\"tex\">a</span> y el exponente <span class=\"tex\">2x^2+1\\to\\infty</span>: es <span class=\"tex\">1^\\infty</span>.<br>\nBase: <span class=\"tex\">\\frac{x^2+a}{x^2-6}=1+\\frac{(x^2+a)-(x^2-6)}{x^2-6}=1+\\frac{a+6}{x^2-6}</span>.<br>\nExponente de <span class=\"tex\">e</span>:\n<div class=\"tex\">\\lim_{x\\to+\\infty}\\frac{a+6}{x^2-6}\\,(2x^2+1)=2(a+6)=2a+12.</div>\nEntonces el límite es <span class=\"tex\">e^{2a+12}</span>. Para que valga <span class=\"tex\">e^{6}</span> tiene que ser <span class=\"tex\">2a+12=6</span>, de donde <span class=\"tex\">a=-3</span>.<br>\nVerificación: con <span class=\"tex\">a=-3</span> la base es <span class=\"tex\">1+\\frac{3}{x^2-6}</span> y <span class=\"tex\">3\\cdot2=6</span>. Para el tema 6 el límite pedido es <span class=\"tex\">e^{4}</span>: <span class=\"tex\">2a+12=4</span> y <span class=\"tex\">a=-4</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 3 · ej. 1</span>Hallar <span class=\"tex\">k</span> tal que: <span class=\"tex\">\\lim_{x\\to\\infty}\\left(\\dfrac{x^2+kx+1}{x^2+3}\\right)^{2x}=e^{-4}</span>. <span class=\"tex\">k=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">k=-2</span>",
  "sol": "Reemplazo: la base <span class=\"tex\">\\frac{x^2+kx+1}{x^2+3}\\to1</span> y el exponente <span class=\"tex\">2x\\to\\infty</span>. Es <span class=\"tex\">1^\\infty</span>.<br>\nBase: <span class=\"tex\">\\frac{x^2+kx+1}{x^2+3}=1+\\frac{(x^2+kx+1)-(x^2+3)}{x^2+3}=1+\\frac{kx-2}{x^2+3}</span>.<br>\nExponente de <span class=\"tex\">e</span>:\n<div class=\"tex\">\\lim_{x\\to\\infty}\\frac{kx-2}{x^2+3}\\cdot2x=\\lim_{x\\to\\infty}\\frac{2kx^2-4x}{x^2+3}=2k.</div>\nEl límite es <span class=\"tex\">e^{2k}</span> y tiene que ser <span class=\"tex\">e^{-4}</span>: <span class=\"tex\">2k=-4</span>, o sea <span class=\"tex\">k=-2</span>.<br>\nTema 4 (límite <span class=\"tex\">e^{6}</span>): <span class=\"tex\">2k=6</span> y <span class=\"tex\">k=3</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 7 · ej. 1</span>Hallar <span class=\"tex\">k</span> tal que <span class=\"tex\">\\lim_{x\\to\\infty}\\left(\\dfrac{2x+1}{2x-3}\\right)^{kx+1}=e</span>. <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">k=\\frac{1}{2}</span>",
  "sol": "Reemplazo: <span class=\"tex\">\\frac{2x+1}{2x-3}\\to1</span> y el exponente <span class=\"tex\">kx+1\\to\\infty</span> (si <span class=\"tex\">k\\neq0</span>). Es <span class=\"tex\">1^\\infty</span>.<br>\nBase: <span class=\"tex\">\\frac{2x+1}{2x-3}=1+\\frac{(2x+1)-(2x-3)}{2x-3}=1+\\frac{4}{2x-3}</span>.<br>\nExponente de <span class=\"tex\">e</span>:\n<div class=\"tex\">\\lim_{x\\to\\infty}\\frac{4}{2x-3}(kx+1)=\\lim_{x\\to\\infty}\\frac{4kx+4}{2x-3}=\\frac{4k}{2}=2k.</div>\nEl límite es <span class=\"tex\">e^{2k}</span>. Debe valer <span class=\"tex\">e=e^{1}</span>, entonces <span class=\"tex\">2k=1</span> y <span class=\"tex\">k=\\frac12</span>.<br>\n(Si <span class=\"tex\">k=0</span> el exponente es 1 y el límite sería 1, no <span class=\"tex\">e</span>: no sirve.)"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 8 · ej. 1</span>Hallar <span class=\"tex\">k</span> tal que <span class=\"tex\">\\lim_{x\\to\\infty}\\left(\\dfrac{2x+1}{2x-3}\\right)^{kx+1}=\\dfrac{1}{e}</span>. <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">k=-\\frac{1}{2}</span>",
  "sol": "Es el mismo límite del tema 7: base <span class=\"tex\">1+\\frac{4}{2x-3}</span> y exponente <span class=\"tex\">kx+1</span>, así que el límite es <span class=\"tex\">e^{2k}</span> (mismo cálculo: <span class=\"tex\">\\frac{4(kx+1)}{2x-3}\\to2k</span>).<br>\nAhora el enunciado pide que valga <span class=\"tex\">\\frac1e=e^{-1}</span>. Igualo los exponentes: <span class=\"tex\">2k=-1</span>, entonces <span class=\"tex\">k=-\\frac12</span>.<br>\nOjo con el signo: <span class=\"tex\">\\frac1e</span> es <span class=\"tex\">e^{-1}</span>, no <span class=\"tex\">e^{1}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 2 · ej. 1</span>Hallar <span class=\"tex\">k\\in\\mathbb{R}</span> tal que: <span class=\"tex\">\\lim_{x\\to+\\infty}\\left(\\sqrt{x^2+kx}-x\\right)=-6</span>. <span class=\"tex\">k=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">k=-12</span>",
  "sol": "Reemplazo: <span class=\"tex\">\\sqrt{x^2+kx}-x\\to\\infty-\\infty</span>, indeterminado. Multiplico y divido por el conjugado <span class=\"tex\">\\sqrt{x^2+kx}+x</span>:\n<div class=\"tex\">\\sqrt{x^2+kx}-x=\\frac{(x^2+kx)-x^2}{\\sqrt{x^2+kx}+x}=\\frac{kx}{\\sqrt{x^2+kx}+x}.</div>\nDivido numerador y denominador por <span class=\"tex\">x</span> (con <span class=\"tex\">x&gt;0</span> entra en la raíz como <span class=\"tex\">\\sqrt{x^2}</span>):\n<div class=\"tex\">\\frac{k}{\\sqrt{1+\\frac{k}{x}}+1}\\xrightarrow[x\\to+\\infty]{}\\frac{k}{\\sqrt{1}+1}=\\frac{k}{2}.</div>\nEl límite vale <span class=\"tex\">\\frac{k}{2}</span>. Pide <span class=\"tex\">-6</span>: <span class=\"tex\">\\frac{k}{2}=-6</span> y <span class=\"tex\">k=-12</span>.<br>\nTema 1 (límite 3): <span class=\"tex\">\\frac{k}{2}=3</span> y <span class=\"tex\">k=6</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 5 · ej. 1</span>Hallar <span class=\"tex\">m\\in\\mathbb{R}</span> tal que: <span class=\"tex\">\\lim_{x\\to+\\infty}\\left(\\sqrt{x^2+2mx+1}-\\sqrt{x^2-2mx+1}\\right)=10</span>. <span class=\"tex\">m=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">m=5</span>",
  "sol": "Es <span class=\"tex\">\\infty-\\infty</span> con dos raíces. Multiplico y divido por el conjugado (la suma de las raíces); arriba queda la resta de lo de adentro:\n<div class=\"tex\">\\frac{(x^2+2mx+1)-(x^2-2mx+1)}{\\sqrt{x^2+2mx+1}+\\sqrt{x^2-2mx+1}}=\\frac{4mx}{\\sqrt{x^2+2mx+1}+\\sqrt{x^2-2mx+1}}.</div>\nDivido arriba y abajo por <span class=\"tex\">x&gt;0</span>:\n<div class=\"tex\">\\frac{4m}{\\sqrt{1+\\frac{2m}{x}+\\frac{1}{x^2}}+\\sqrt{1-\\frac{2m}{x}+\\frac{1}{x^2}}}\\to\\frac{4m}{1+1}=2m.</div>\nPide que valga <span class=\"tex\">10</span>: <span class=\"tex\">2m=10</span>, entonces <span class=\"tex\">m=5</span>.<br>\nTema 6 (límite <span class=\"tex\">-8</span>): <span class=\"tex\">2m=-8</span> y <span class=\"tex\">m=-4</span>."
 }
]);

registerReveals('analisis-parcial', '4', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 07/05/2024 · tema 2 · ej. 1b</span>Sea la función <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\ln(1+x^2)}{e^{x^2}-1} &amp; x\\neq 0\\\\ 4a-15 &amp; x=0\\end{cases}</span>. Determinar <span class=\"tex\">a\\in\\mathbb{R}</span> tal que la función <span class=\"tex\">f</span> sea continua en <span class=\"tex\">x=0</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=4</span>",
  "sol": "Continua en <span class=\"tex\">x=0</span> significa <span class=\"tex\">\\lim_{x\\to0}f(x)=f(0)</span>.<br>\nValor: <span class=\"tex\">f(0)=4a-15</span>.<br>\nLímite: con la fórmula de <span class=\"tex\">x\\neq0</span> es <span class=\"tex\">\\frac{\\ln(1+x^2)}{e^{x^2}-1}\\to\\frac00</span>, y por L'Hôpital da <span class=\"tex\">1</span> (cuenta en la sección 2).<br>\nIgualo: <span class=\"tex\">4a-15=1\\Rightarrow4a=16\\Rightarrow a=4</span>.<br>\nTema 1 de esa fecha: <span class=\"tex\">f(0)=2a-3</span>, entonces <span class=\"tex\">2a-3=1</span> y <span class=\"tex\">a=2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 5 · ej. 2b</span>Dada <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{1}{x+2}-\\dfrac{1}{e^{x+2}-1} &amp; x\\neq -2\\\\ 2a+3 &amp; x=-2\\end{cases}</span>. Determinar el valor de <span class=\"tex\">a\\in\\mathbb{R}</span> para que <span class=\"tex\">f</span> sea contínua en <span class=\"tex\">x=-2</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=-\\frac{5}{4}</span>",
  "sol": "Valor: <span class=\"tex\">f(-2)=2a+3</span>.<br>\nLímite con la fórmula de <span class=\"tex\">x\\neq-2</span>: <span class=\"tex\">\\lim_{x\\to-2}\\left(\\frac{1}{x+2}-\\frac{1}{e^{x+2}-1}\\right)=\\frac12</span> (es un <span class=\"tex\">\\infty-\\infty</span> que se pasa a una fracción y se resuelve con L'Hôpital dos veces, sección 2).<br>\nIgualo: <span class=\"tex\">2a+3=\\frac12\\Rightarrow2a=-\\frac52\\Rightarrow a=-\\frac54</span>.<br>\nTema 6: <span class=\"tex\">f(-2)=3a-2</span> y <span class=\"tex\">3a-2=\\frac12</span> da <span class=\"tex\">a=\\frac56</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 1 · ej. 2</span>Dada <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{a\\operatorname{sen}^2(ax)}{x^2} &amp; x\\neq 0\\\\ 64 &amp; x=0\\end{cases}</span>. Determinar, si existe, el valor de <span class=\"tex\">a\\in\\mathbb{R}</span> para que <span class=\"tex\">f</span> sea continua en <span class=\"tex\">x=0</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=4</span>",
  "sol": "Valor: <span class=\"tex\">f(0)=64</span>.<br>\nLímite: reescribo con el notable <span class=\"tex\">\\frac{\\operatorname{sen}u}{u}\\to1</span>, tomando <span class=\"tex\">u=ax</span>:\n<div class=\"tex\">\\frac{a\\operatorname{sen}^2(ax)}{x^2}=a\\cdot\\left(\\frac{\\operatorname{sen}(ax)}{x}\\right)^2=a\\cdot\\left(a\\cdot\\frac{\\operatorname{sen}(ax)}{ax}\\right)^2\\xrightarrow[x\\to0]{}a\\cdot a^2=a^3.</div>\n(También sale con L'Hôpital, y da lo mismo.)<br>\nIgualo: <span class=\"tex\">a^3=64\\Rightarrow a=4</span> (la única raíz real).<br>\nTema 2: <span class=\"tex\">f(0)=-8</span> y <span class=\"tex\">a^3=-8</span> da <span class=\"tex\">a=-2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 14/06/2024 · tema 7 · ej. 4a</span>Sea la función <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{6x-4\\ln(x)-6}{x-1} &amp; x&gt;1\\\\ 2k-12 &amp; x\\leq 1\\end{cases}</span>. (a) Determinar <span class=\"tex\">k\\in\\mathbb{R}</span> tal que la función <span class=\"tex\">f</span> sea continua en <span class=\"tex\">x=1</span>: .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">7</span>",
  "sol": "La función tiene dos ramas y <span class=\"tex\">x=1</span> pertenece a la de abajo (<span class=\"tex\">x\\leq1</span>): <span class=\"tex\">f(1)=2k-12</span>. Por la izquierda <span class=\"tex\">f</span> vale siempre <span class=\"tex\">2k-12</span>, así que el límite lateral izquierdo es <span class=\"tex\">2k-12</span> sin hacer cuentas.<br>\nHay que mirar el límite por la derecha, con la fórmula de <span class=\"tex\">x&gt;1</span>: <span class=\"tex\">\\frac{6x-4\\ln x-6}{x-1}</span> da <span class=\"tex\">\\frac{6-0-6}{0}=\\frac00</span>. L'Hôpital: derivo arriba <span class=\"tex\">6-\\frac4x</span> y abajo <span class=\"tex\">1</span>:\n<div class=\"tex\">\\lim_{x\\to1^+}\\frac{6-\\frac4x}{1}=6-4=2.</div>\nPara que sea continua, el límite por derecha tiene que ser igual a <span class=\"tex\">f(1)</span>: <span class=\"tex\">2k-12=2\\Rightarrow2k=14\\Rightarrow k=7</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 12/11/2024 · tema 7 · ej. 2</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\ln(1+ax)+\\operatorname{sen}(4x)}{x} &amp; x\\neq 0\\\\ 9 &amp; x=0\\end{cases}</span>. Hallar todos los valores de <span class=\"tex\">a\\in\\mathbb{R}</span> para que la función sea continua en todo su dominio. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=5</span>",
  "sol": "Valor: <span class=\"tex\">f(0)=9</span>.<br>\nLímite con la fórmula de <span class=\"tex\">x\\neq0</span>: <span class=\"tex\">\\frac{\\ln(1+ax)+\\operatorname{sen}(4x)}{x}</span> da <span class=\"tex\">\\frac{0+0}{0}=\\frac00</span>. L'Hôpital: derivo arriba <span class=\"tex\">\\frac{a}{1+ax}+4\\cos(4x)</span> y abajo <span class=\"tex\">1</span>:\n<div class=\"tex\">\\lim_{x\\to0}\\left(\\frac{a}{1+ax}+4\\cos(4x)\\right)=a+4.</div>\nIgualo: <span class=\"tex\">a+4=9\\Rightarrow a=5</span>.<br>\nEn <span class=\"tex\">x\\neq0</span> la función es continua (cociente de funciones continuas, con denominador no nulo), así que alcanza con pedir continuidad en 0. Es el único valor, por eso la respuesta es <span class=\"tex\">a=5</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 2 · ej. 3a</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{4x-2\\ln(x)-4}{x-1} &amp; \\text{si } x\\neq 1\\\\ 2k-1 &amp; \\text{si } x=1\\end{cases}</span>. Hallar el valor de <span class=\"tex\">k\\in\\mathbb{R}</span> para que la función resulte continua en <span class=\"tex\">x=1</span>. <span class=\"tex\">k=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">k=\\frac{3}{2}</span>",
  "sol": "Valor: <span class=\"tex\">f(1)=2k-1</span>.<br>\nLímite con la fórmula de <span class=\"tex\">x\\neq1</span>: <span class=\"tex\">\\frac{4x-2\\ln x-4}{x-1}</span> da <span class=\"tex\">\\frac{4-0-4}{0}=\\frac00</span>. L'Hôpital: arriba <span class=\"tex\">4-\\frac2x</span>, abajo <span class=\"tex\">1</span>:\n<div class=\"tex\">\\lim_{x\\to1}\\left(4-\\frac{2}{x}\\right)=4-2=2.</div>\nIgualo: <span class=\"tex\">2k-1=2\\Rightarrow k=\\frac32</span>.<br>\nTema 1: <span class=\"tex\">f(1)=2k+1</span> y <span class=\"tex\">2k+1=2</span> da <span class=\"tex\">k=\\frac12</span> (está en el simulacro)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 3 · ej. 3a</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{e^{x-1}-x}{x-1} &amp; \\text{si } x\\neq 1\\\\ k-5 &amp; \\text{si } x=1\\end{cases}</span>. Hallar el valor de <span class=\"tex\">k</span> para que <span class=\"tex\">f</span> sea continua en <span class=\"tex\">x=1</span>. <span class=\"tex\">k=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">k=5</span>",
  "sol": "Valor: <span class=\"tex\">f(1)=k-5</span>.<br>\nLímite con la fórmula de <span class=\"tex\">x\\neq1</span>: <span class=\"tex\">\\frac{e^{x-1}-x}{x-1}</span> da <span class=\"tex\">\\frac{e^0-1}{0}=\\frac00</span>. L'Hôpital: arriba <span class=\"tex\">e^{x-1}-1</span>, abajo <span class=\"tex\">1</span>:\n<div class=\"tex\">\\lim_{x\\to1}\\left(e^{x-1}-1\\right)=e^0-1=0.</div>\nIgualo: <span class=\"tex\">k-5=0\\Rightarrow k=5</span>.<br>\nTema 4: <span class=\"tex\">f(1)=k-6</span>, entonces <span class=\"tex\">k=6</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 5 · ej. 3a</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\operatorname{sen}\\left(x-\\frac{\\pi}{2}\\right)}{x-\\frac{\\pi}{2}}+\\left(x-\\frac{\\pi}{2}\\right) &amp; \\text{si } x\\neq\\frac{\\pi}{2}\\\\ 5k &amp; \\text{si } x=\\frac{\\pi}{2}\\end{cases}</span>. Hallar <span class=\"tex\">k\\in\\mathbb{R}</span> para que <span class=\"tex\">f</span> resulte continua en <span class=\"tex\">x=\\frac{\\pi}{2}</span>. <span class=\"tex\">k=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">k=\\frac{1}{5}</span>",
  "sol": "Valor: <span class=\"tex\">f\\left(\\frac{\\pi}{2}\\right)=5k</span>.<br>\nLímite: llamo <span class=\"tex\">u=x-\\frac{\\pi}{2}</span>, que tiende a 0. La fórmula queda <span class=\"tex\">\\frac{\\operatorname{sen}u}{u}+u</span>:\n<div class=\"tex\">\\lim_{u\\to0}\\left(\\frac{\\operatorname{sen}u}{u}+u\\right)=1+0=1.</div>\nIgualo: <span class=\"tex\">5k=1\\Rightarrow k=\\frac15</span>.<br>\nTema 6: el valor es <span class=\"tex\">3k</span> y <span class=\"tex\">3k=1</span> da <span class=\"tex\">k=\\frac13</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 7 · ej. 3a</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\sqrt{x+3}-2}{x-1} &amp; \\text{si } x\\neq 1\\\\ k^2 &amp; \\text{si } x=1\\end{cases}</span>. Hallar TODOS los valores de <span class=\"tex\">k</span> para que la función sea continua en <span class=\"tex\">x=1</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">k=\\pm\\frac{1}{2}</span>",
  "sol": "Valor: <span class=\"tex\">f(1)=k^2</span>.<br>\nLímite con la fórmula de <span class=\"tex\">x\\neq1</span>: <span class=\"tex\">\\frac{\\sqrt{x+3}-2}{x-1}</span> da <span class=\"tex\">\\frac{2-2}{0}=\\frac00</span>. L'Hôpital: la derivada de <span class=\"tex\">\\sqrt{x+3}-2</span> es <span class=\"tex\">\\frac{1}{2\\sqrt{x+3}}</span> y la de <span class=\"tex\">x-1</span> es <span class=\"tex\">1</span>:\n<div class=\"tex\">\\lim_{x\\to1}\\frac{1}{2\\sqrt{x+3}}=\\frac{1}{2\\cdot2}=\\frac14.</div>\n(También sale multiplicando por el conjugado: <span class=\"tex\">\\frac{x-1}{(x-1)(\\sqrt{x+3}+2)}=\\frac{1}{\\sqrt{x+3}+2}\\to\\frac14</span>.)<br>\nIgualo: <span class=\"tex\">k^2=\\frac14\\Rightarrow k=\\frac12</span> o <span class=\"tex\">k=-\\frac12</span>. Piden todos los valores, así que van los dos.<br>\nTema 8: el valor es <span class=\"tex\">9k^2</span>: <span class=\"tex\">9k^2=\\frac14\\Rightarrow k^2=\\frac1{36}\\Rightarrow k=\\pm\\frac16</span>."
 }
]);

registerReveals('analisis-parcial', '5', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 3 · ej. 2</span>Dada <span class=\"tex\">g(x)=\\begin{cases}\\sqrt{x}-1 &amp; x\\geq 1\\\\ 3a\\operatorname{sen}(x-1) &amp; x&lt;1\\end{cases}</span>. Determinar el valor de <span class=\"tex\">a\\in\\mathbb{R}</span> para que <span class=\"tex\">g</span> sea derivable en <span class=\"tex\">x=1</span>. <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">a=\\frac{1}{6}</span>",
  "sol": "Primero miro la continuidad en <span class=\"tex\">x=1</span>: <span class=\"tex\">g(1)=\\sqrt1-1=0</span>; por la izquierda <span class=\"tex\">3a\\operatorname{sen}(x-1)\\to3a\\operatorname{sen}0=0</span>. Es continua para cualquier <span class=\"tex\">a</span>.<br>\nDerivada por la izquierda (<span class=\"tex\">h\\to0^-</span>, rama <span class=\"tex\">x&lt;1</span>):\n<div class=\"tex\">\\lim_{h\\to0^-}\\frac{g(1+h)-g(1)}{h}=\\lim_{h\\to0^-}\\frac{3a\\operatorname{sen}(h)-0}{h}=3a\\cdot1=3a.</div>\nDerivada por la derecha (<span class=\"tex\">h\\to0^+</span>, rama <span class=\"tex\">x\\geq1</span>), multiplicando y dividiendo por el conjugado:\n<div class=\"tex\">\\lim_{h\\to0^+}\\frac{\\sqrt{1+h}-1}{h}=\\lim_{h\\to0^+}\\frac{(1+h)-1}{h\\,(\\sqrt{1+h}+1)}=\\lim_{h\\to0^+}\\frac{1}{\\sqrt{1+h}+1}=\\frac12.</div>\nPara que sea derivable las dos tienen que coincidir: <span class=\"tex\">3a=\\frac12\\Rightarrow a=\\frac16</span>.<br>\nTema 4: <span class=\"tex\">5a=\\frac12</span> y <span class=\"tex\">a=\\frac1{10}</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 14/06/2024 · tema 7 · ej. 4b</span>Sea la función <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{6x-4\\ln(x)-6}{x-1} &amp; x&gt;1\\\\ 2k-12 &amp; x\\leq 1\\end{cases}</span>. (b) Calcular, si existe, <span class=\"tex\">f'(1)=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "NO EXISTE",
  "sol": "Para que exista <span class=\"tex\">f'(1)</span> la función tiene que ser continua en 1, así que uso <span class=\"tex\">k=7</span> del inciso anterior: <span class=\"tex\">f(1)=2k-12=2</span>.<br>\nDerivada por la izquierda: para <span class=\"tex\">x\\leq1</span>, <span class=\"tex\">f</span> es constante igual a <span class=\"tex\">2</span>, entonces <span class=\"tex\">\\frac{f(1+h)-f(1)}{h}=\\frac{2-2}{h}=0</span> y el límite es <span class=\"tex\">0</span>.<br>\nDerivada por la derecha: <span class=\"tex\">f(1+h)=\\frac{6(1+h)-4\\ln(1+h)-6}{h}=\\frac{6h-4\\ln(1+h)}{h}</span>, entonces\n<div class=\"tex\">\\frac{f(1+h)-2}{h}=\\frac{6h-4\\ln(1+h)-2h}{h^2}=\\frac{4h-4\\ln(1+h)}{h^2}.</div>\nEs <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{4-\\frac{4}{1+h}}{2h}</span>, otra vez <span class=\"tex\">\\frac00</span>. L'Hôpital de nuevo: <span class=\"tex\">\\frac{4/(1+h)^2}{2}\\to\\frac42=2</span>.<br>\nLos límites laterales son <span class=\"tex\">0</span> (izquierda) y <span class=\"tex\">2</span> (derecha), no coinciden: <b>no existe <span class=\"tex\">f'(1)</span></b>. La función tiene un \"pico\" en <span class=\"tex\">x=1</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 12/11/2024 · tema 7 · ej. 1</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\cos(6x)-1}{x} &amp; x&gt;0\\\\ kx &amp; x\\leq 0\\end{cases}</span>. Hallar <span class=\"tex\">k\\in\\mathbb{R}</span> para que la función sea derivable en todo su dominio. <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">k=-18</span>",
  "sol": "Valor: <span class=\"tex\">f(0)=k\\cdot0=0</span>. Para <span class=\"tex\">x&gt;0</span> la fórmula <span class=\"tex\">\\frac{\\cos(6x)-1}{x}</span> tiende a <span class=\"tex\">0</span> cuando <span class=\"tex\">x\\to0^+</span>, así que <span class=\"tex\">f</span> es continua en 0 para todo <span class=\"tex\">k</span>, y es derivable en <span class=\"tex\">x\\neq0</span>.<br>\nDerivada por la derecha (<span class=\"tex\">h\\to0^+</span>):\n<div class=\"tex\">\\frac{f(h)-f(0)}{h}=\\frac{\\frac{\\cos(6h)-1}{h}-0}{h}=\\frac{\\cos(6h)-1}{h^2}.</div>\nEs <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{-6\\operatorname{sen}(6h)}{2h}</span>, otra vez <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{-36\\cos(6h)}{2}\\to-18</span>.<br>\nDerivada por la izquierda (<span class=\"tex\">h\\to0^-</span>, rama <span class=\"tex\">kx</span>): <span class=\"tex\">\\frac{kh-0}{h}=k</span>.<br>\nDerivable en 0 si <span class=\"tex\">k=-18</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 1 · ej. 4</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\operatorname{sen}^2(x)}{2x} &amp; x\\neq 0\\\\ 0 &amp; x=0\\end{cases}</span>. Hallar, si existe, <span class=\"tex\">f'(0)=</span> ........... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">f'(0)=\\dfrac{1}{2}</span>",
  "sol": "Valor: <span class=\"tex\">f(0)=0</span> (dato). La función es continua en 0: <span class=\"tex\">\\frac{\\operatorname{sen}^2x}{2x}=\\frac{\\operatorname{sen}x}{x}\\cdot\\frac{\\operatorname{sen}x}{2}\\to1\\cdot0=0</span>.<br>\nCociente incremental:\n<div class=\"tex\">\\frac{f(h)-f(0)}{h}=\\frac{\\frac{\\operatorname{sen}^2h}{2h}}{h}=\\frac{\\operatorname{sen}^2h}{2h^2}=\\frac12\\left(\\frac{\\operatorname{sen}h}{h}\\right)^2\\xrightarrow[h\\to0]{}\\frac12\\cdot1^2=\\frac12.</div>\nEntonces <span class=\"tex\">f'(0)=\\frac12</span>.<br>\nTema 2: con <span class=\"tex\">3x</span> en el denominador queda <span class=\"tex\">\\frac13</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 2 · ej. 3b</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{4x-2\\ln(x)-4}{x-1} &amp; \\text{si } x\\neq 1\\\\ 2k-1 &amp; \\text{si } x=1\\end{cases}</span>. Calcular <span class=\"tex\">f'(1)</span>: <span class=\"tex\">\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f'(1)=1</span>",
  "sol": "Para que exista <span class=\"tex\">f'(1)</span> la función tiene que ser continua en 1: uso <span class=\"tex\">k=\\frac32</span> del inciso anterior, así <span class=\"tex\">f(1)=2k-1=2</span>.<br>\nCociente incremental con <span class=\"tex\">x\\to1</span>:\n<div class=\"tex\">f'(1)=\\lim_{x\\to1}\\frac{\\frac{4x-2\\ln x-4}{x-1}-2}{x-1}=\\lim_{x\\to1}\\frac{4x-2\\ln x-4-2(x-1)}{(x-1)^2}=\\lim_{x\\to1}\\frac{2x-2\\ln x-2}{(x-1)^2}.</div>\nEs <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{2-\\frac{2}{x}}{2(x-1)}</span>, otra vez <span class=\"tex\">\\frac00</span>. Simplifico antes de seguir: <span class=\"tex\">2-\\frac2x=\\frac{2(x-1)}{x}</span>, entonces\n<div class=\"tex\">\\frac{2(x-1)/x}{2(x-1)}=\\frac1x\\to1.</div>\nResultado: <span class=\"tex\">f'(1)=1</span>. Es el mismo en el tema 1 (con <span class=\"tex\">k=\\frac12</span>, <span class=\"tex\">f(1)=2</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 3 · ej. 3b</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{e^{x-1}-x}{x-1} &amp; \\text{si } x\\neq 1\\\\ k-5 &amp; \\text{si } x=1\\end{cases}</span>. Determinar <span class=\"tex\">f'(1)=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f'(1)=\\frac{1}{2}</span>",
  "sol": "Continuidad: con <span class=\"tex\">k=5</span> del inciso anterior, <span class=\"tex\">f(1)=k-5=0</span>.<br>\nCociente incremental:\n<div class=\"tex\">f'(1)=\\lim_{x\\to1}\\frac{\\frac{e^{x-1}-x}{x-1}-0}{x-1}=\\lim_{x\\to1}\\frac{e^{x-1}-x}{(x-1)^2}.</div>\nEs <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{e^{x-1}-1}{2(x-1)}</span>, otra vez <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{e^{x-1}}{2}\\to\\frac12</span>.<br>\nResultado: <span class=\"tex\">f'(1)=\\frac12</span> (igual en el tema 4, con <span class=\"tex\">k=6</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 5 · ej. 3b</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\operatorname{sen}\\left(x-\\frac{\\pi}{2}\\right)}{x-\\frac{\\pi}{2}}+\\left(x-\\frac{\\pi}{2}\\right) &amp; \\text{si } x\\neq\\frac{\\pi}{2}\\\\ 5k &amp; \\text{si } x=\\frac{\\pi}{2}\\end{cases}</span>. Calcular <span class=\"tex\">f'\\left(\\frac{\\pi}{2}\\right)</span>: <span class=\"tex\">\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f'\\left(\\frac{\\pi}{2}\\right)=1</span>",
  "sol": "Continuidad: con <span class=\"tex\">k=\\frac15</span>, <span class=\"tex\">f\\left(\\frac{\\pi}{2}\\right)=5k=1</span>.<br>\nCambio de variable <span class=\"tex\">h=x-\\frac{\\pi}{2}</span>: <span class=\"tex\">f\\left(\\frac{\\pi}{2}+h\\right)=\\frac{\\operatorname{sen}h}{h}+h</span>. El cociente incremental es\n<div class=\"tex\">\\frac{\\left(\\frac{\\operatorname{sen}h}{h}+h\\right)-1}{h}=\\frac{\\operatorname{sen}h+h^2-h}{h^2}.</div>\nEs <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{\\cos h+2h-1}{2h}</span>, otra vez <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{-\\operatorname{sen}h+2}{2}\\to\\frac{0+2}{2}=1</span>.<br>\nResultado: <span class=\"tex\">f'\\left(\\frac{\\pi}{2}\\right)=1</span> (igual en el tema 6, con <span class=\"tex\">k=\\frac13</span>)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 7 · ej. 3b</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\sqrt{x+3}-2}{x-1} &amp; \\text{si } x\\neq 1\\\\ k^2 &amp; \\text{si } x=1\\end{cases}</span>. Calcular <span class=\"tex\">f'(1)</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f'(1)=-\\frac{1}{64}</span>",
  "sol": "Continuidad: con <span class=\"tex\">k=\\pm\\frac12</span> resulta <span class=\"tex\">f(1)=k^2=\\frac14</span> (los dos valores dan lo mismo).<br>\nCociente incremental:\n<div class=\"tex\">f'(1)=\\lim_{x\\to1}\\frac{\\frac{\\sqrt{x+3}-2}{x-1}-\\frac14}{x-1}=\\lim_{x\\to1}\\frac{4(\\sqrt{x+3}-2)-(x-1)}{4(x-1)^2}.</div>\nEs <span class=\"tex\">\\frac00</span>. L'Hôpital (el 4 de abajo queda de factor): arriba <span class=\"tex\">\\frac{2}{\\sqrt{x+3}}-1</span>, abajo <span class=\"tex\">8(x-1)</span>. Sigue siendo <span class=\"tex\">\\frac00</span> (en <span class=\"tex\">x=1</span> arriba da <span class=\"tex\">1-1=0</span>).<br>\nL'Hôpital otra vez: la derivada de <span class=\"tex\">2(x+3)^{-1/2}-1</span> es <span class=\"tex\">-(x+3)^{-3/2}</span>, que en <span class=\"tex\">x=1</span> vale <span class=\"tex\">-\\frac18</span>, y la de <span class=\"tex\">8(x-1)</span> es <span class=\"tex\">8</span>:\n<div class=\"tex\">f'(1)=\\frac{-1/8}{8}=-\\frac1{64}.</div>\nTema 8: <span class=\"tex\">9k^2=\\frac14</span> también da <span class=\"tex\">f(1)=\\frac14</span>, y el resultado es el mismo, <span class=\"tex\">-\\frac1{64}</span>."
 }
]);

registerReveals('analisis-parcial', '6', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 07/05/2024 · tema 2 · ej. 3a</span>Sea <span class=\"tex\">f(x)=2e^{x-1}+\\operatorname{sen}(1-x)-3x\\,\\ln(2x-1)</span>. La pendiente de la recta tangente al gráfico de <span class=\"tex\">f</span> en <span class=\"tex\">x=1</span> es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">-5</span>",
  "sol": "La pendiente es <span class=\"tex\">m=f'(1)</span>. Derivo cada término:<br>\n<span class=\"tex\">(2e^{x-1})'=2e^{x-1}</span>.<br>\n<span class=\"tex\">(\\operatorname{sen}(1-x))'=\\cos(1-x)\\cdot(-1)=-\\cos(1-x)</span> (cadena: la derivada de <span class=\"tex\">1-x</span> es <span class=\"tex\">-1</span>).<br>\n<span class=\"tex\">(-3x\\ln(2x-1))'=-3\\left[\\ln(2x-1)+x\\cdot\\frac{2}{2x-1}\\right]</span> (producto, y cadena en el logaritmo).\n<div class=\"tex\">f'(x)=2e^{x-1}-\\cos(1-x)-3\\left[\\ln(2x-1)+\\frac{2x}{2x-1}\\right].</div>\nReemplazo <span class=\"tex\">x=1</span>: <span class=\"tex\">e^0=1</span>, <span class=\"tex\">\\cos0=1</span>, <span class=\"tex\">\\ln1=0</span> y <span class=\"tex\">\\frac{2\\cdot1}{2-1}=2</span>:\n<div class=\"tex\">f'(1)=2-1-3(0+2)=-5.</div>\nEn el tema 1 (<span class=\"tex\">e^{x-1}+\\operatorname{sen}(1-x)-5x\\ln(2x-1)</span>) da <span class=\"tex\">1-1-5\\cdot2=-10</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 07/05/2024 · tema 2 · ej. 3b</span>Sea <span class=\"tex\">f(x)=2e^{x-1}+\\operatorname{sen}(1-x)-3x\\,\\ln(2x-1)</span>. La ecuación de la recta tangente al gráfico de <span class=\"tex\">f</span> en <span class=\"tex\">x=1</span> es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=-5x+7</span>",
  "sol": "Punto: <span class=\"tex\">f(1)=2e^{0}+\\operatorname{sen}0-3\\cdot1\\cdot\\ln1=2+0-0=2</span>, o sea <span class=\"tex\">(1,2)</span>.<br>\nPendiente: <span class=\"tex\">m=-5</span> (inciso anterior).<br>\nRecta: <span class=\"tex\">y-2=-5(x-1)\\Rightarrow y=-5x+5+2=-5x+7</span>.<br>\nTema 1: <span class=\"tex\">f(1)=1</span> y <span class=\"tex\">m=-10</span>, entonces <span class=\"tex\">y-1=-10(x-1)</span> y <span class=\"tex\">y=-10x+11</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 3 · ej. 3</span>Sea <span class=\"tex\">f(x)=e^{(x^2-4)}+3\\cos(x-2)</span>. La ecuación de la recta tangente al gráfico de <span class=\"tex\">f</span> en el punto de abscisa <span class=\"tex\">x=2</span> es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=4x-4</span>",
  "sol": "Punto: <span class=\"tex\">f(2)=e^{2^2-4}+3\\cos(0)=e^0+3=4</span>, o sea <span class=\"tex\">(2,4)</span>.<br>\nDerivada: <span class=\"tex\">(e^{x^2-4})'=2x\\,e^{x^2-4}</span> y <span class=\"tex\">(3\\cos(x-2))'=-3\\operatorname{sen}(x-2)</span>, entonces\n<div class=\"tex\">f'(x)=2x\\,e^{x^2-4}-3\\operatorname{sen}(x-2),\\qquad m=f'(2)=4\\cdot1-3\\cdot0=4.</div>\nRecta: <span class=\"tex\">y-4=4(x-2)\\Rightarrow y=4x-4</span>.<br>\nTema 4 (con <span class=\"tex\">2\\cos(x-2)</span>): <span class=\"tex\">f(2)=1+2=3</span>, la pendiente sigue siendo <span class=\"tex\">4</span> y la recta es <span class=\"tex\">y=4x-5</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 3 · ej. 4</span>Dadas las funciones <span class=\"tex\">f(x)=6x^2\\ln\\!\\left(\\dfrac{x}{4}\\right)</span> y <span class=\"tex\">g(x)=3x^2</span>, hallar <span class=\"tex\">x_0&gt;0</span> tal que las rectas tangentes a los gráficos de <span class=\"tex\">f</span> y <span class=\"tex\">g</span> sean paralelas en <span class=\"tex\">x=x_0</span>. <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">x_0=4</span>",
  "sol": "Dos rectas tangentes son paralelas cuando tienen la misma pendiente, o sea <span class=\"tex\">f'(x_0)=g'(x_0)</span>.<br>\nDerivadas (en <span class=\"tex\">f</span>, producto y cadena: <span class=\"tex\">\\left(\\ln\\frac x4\\right)'=\\frac1x</span>):\n<div class=\"tex\">f'(x)=12x\\ln\\frac x4+6x^2\\cdot\\frac1x=12x\\ln\\frac x4+6x,\\qquad g'(x)=6x.</div>\nIgualo: <span class=\"tex\">12x\\ln\\frac{x}{4}+6x=6x\\Rightarrow12x\\ln\\frac x4=0</span>.<br>\nUn producto es cero si algún factor lo es: <span class=\"tex\">x=0</span> (se descarta, piden <span class=\"tex\">x_0&gt;0</span>) o <span class=\"tex\">\\ln\\frac x4=0\\Rightarrow\\frac x4=1\\Rightarrow x=4</span>.<br>\nEntonces <span class=\"tex\">x_0=4</span>. Tema 4: con <span class=\"tex\">\\frac x5</span> da <span class=\"tex\">x_0=5</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 5 · ej. 3</span>Sea <span class=\"tex\">g(x)</span> una función derivable tal que <span class=\"tex\">g(0)=\\dfrac{\\pi}{3}</span>, si <span class=\"tex\">\\cos(g(x))=2x-\\sqrt{x^2+5x+4}</span>, el valor de <span class=\"tex\">g'(0)</span> es igual a: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">g'(0)=-\\frac{\\sqrt{3}}{2}</span>",
  "sol": "Derivo los dos miembros respecto de <span class=\"tex\">x</span>, con <span class=\"tex\">g</span> función de <span class=\"tex\">x</span>. Izquierda (cadena): <span class=\"tex\">-\\operatorname{sen}(g(x))\\,g'(x)</span>. Derecha: <span class=\"tex\">2-\\frac{2x+5}{2\\sqrt{x^2+5x+4}}</span>.\n<div class=\"tex\">-\\operatorname{sen}(g(x))\\,g'(x)=2-\\frac{2x+5}{2\\sqrt{x^2+5x+4}}.</div>\nReemplazo <span class=\"tex\">x=0</span>: <span class=\"tex\">\\sqrt{4}=2</span>, entonces el segundo miembro es <span class=\"tex\">2-\\frac{5}{4}=\\frac34</span>. Con <span class=\"tex\">g(0)=\\frac\\pi3</span>, <span class=\"tex\">\\operatorname{sen}\\frac\\pi3=\\frac{\\sqrt3}{2}</span>:\n<div class=\"tex\">-\\frac{\\sqrt3}{2}\\,g'(0)=\\frac34\\Rightarrow g'(0)=-\\frac{3}{2\\sqrt3}=-\\frac{\\sqrt3}{2}.</div>\nAclaración: el dato <span class=\"tex\">g(0)=\\frac{\\pi}{3}</span> no es compatible con la ecuación en <span class=\"tex\">x=0</span> (el segundo miembro vale <span class=\"tex\">-2</span> y un coseno no puede valer <span class=\"tex\">-2</span>). Pero el ejercicio sólo usa ese dato para calcular <span class=\"tex\">\\operatorname{sen}(g(0))</span>, y la respuesta oficial sale con esta cuenta.<br>\nTema 6: <span class=\"tex\">g(0)=\\frac\\pi6</span>, <span class=\"tex\">\\operatorname{sen}\\frac\\pi6=\\frac12</span> y <span class=\"tex\">-\\frac12g'(0)=\\frac34</span> da <span class=\"tex\">g'(0)=-\\frac32</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 12/11/2024 · tema 7 · ej. 3</span>Determinar <span class=\"tex\">a\\in\\mathbb{R}</span> para que la recta tangente al gráfico de <span class=\"tex\">f(x)=(ax+2)\\cdot e^{ax}</span> en <span class=\"tex\">x=0</span> sea <span class=\"tex\">y=6x+2</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=2</span>",
  "sol": "Derivo con producto y cadena: <span class=\"tex\">f'(x)=a\\,e^{ax}+(ax+2)\\,a\\,e^{ax}</span>. En <span class=\"tex\">x=0</span>: <span class=\"tex\">e^0=1</span>, entonces <span class=\"tex\">f'(0)=a+2a=3a</span>.<br>\nLa recta <span class=\"tex\">y=6x+2</span> tiene pendiente <span class=\"tex\">6</span>, así que <span class=\"tex\">3a=6\\Rightarrow a=2</span>.<br>\nVerifico el punto: <span class=\"tex\">f(0)=(0+2)e^0=2</span> y la recta en <span class=\"tex\">x=0</span> vale <span class=\"tex\">2</span>. Coincide (si no coincidiera, no habría ningún <span class=\"tex\">a</span> posible).<br>\nEntonces <span class=\"tex\">a=2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 14/06/2024 · tema 7 · ej. 4c</span>Sea la función <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{6x-4\\ln(x)-6}{x-1} &amp; x&gt;1\\\\ 2k-12 &amp; x\\leq 1\\end{cases}</span>. (c) Calcular, si existe, la pendiente de la recta tangente al gráfico de <span class=\"tex\">f</span> en <span class=\"tex\">x=2</span>: .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">4\\ln(2)-2</span>",
  "sol": "En <span class=\"tex\">x=2</span> (mayor que 1) la función es la fórmula <span class=\"tex\">\\frac{6x-4\\ln x-6}{x-1}</span>, que se deriva con la regla del cociente. Con <span class=\"tex\">u=6x-4\\ln x-6</span> (<span class=\"tex\">u'=6-\\frac4x</span>) y <span class=\"tex\">v=x-1</span> (<span class=\"tex\">v'=1</span>):\n<div class=\"tex\">f'(x)=\\frac{\\left(6-\\frac4x\\right)(x-1)-(6x-4\\ln x-6)\\cdot1}{(x-1)^2}.</div>\nEn <span class=\"tex\">x=2</span>: <span class=\"tex\">6-\\frac42=4</span>, <span class=\"tex\">x-1=1</span> y <span class=\"tex\">6\\cdot2-4\\ln2-6=6-4\\ln2</span>. Entonces\n<div class=\"tex\">f'(2)=\\frac{4\\cdot1-(6-4\\ln2)}{1}=4\\ln2-2.</div>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 2 · ej. 3c</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{4x-2\\ln(x)-4}{x-1} &amp; \\text{si } x\\neq 1\\\\ 2k-1 &amp; \\text{si } x=1\\end{cases}</span>. Hallar la pendiente de la recta tangente al gráfico de <span class=\"tex\">f</span> en <span class=\"tex\">x=2</span>: <span class=\"tex\">\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f'(2)=-1+2\\ln(2)</span>",
  "sol": "En <span class=\"tex\">x=2</span> vale la fórmula <span class=\"tex\">\\frac{4x-2\\ln x-4}{x-1}</span>. Regla del cociente con <span class=\"tex\">u=4x-2\\ln x-4</span> (<span class=\"tex\">u'=4-\\frac2x</span>) y <span class=\"tex\">v=x-1</span> (<span class=\"tex\">v'=1</span>):\n<div class=\"tex\">f'(x)=\\frac{\\left(4-\\frac2x\\right)(x-1)-(4x-2\\ln x-4)}{(x-1)^2}.</div>\nEn <span class=\"tex\">x=2</span>: <span class=\"tex\">4-\\frac22=3</span>, <span class=\"tex\">x-1=1</span> y <span class=\"tex\">4\\cdot2-2\\ln2-4=4-2\\ln2</span>:\n<div class=\"tex\">f'(2)=\\frac{3\\cdot1-(4-2\\ln2)}{1}=-1+2\\ln2.</div>\nEs el mismo resultado del tema 1."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 3 · ej. 3c</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{e^{x-1}-x}{x-1} &amp; \\text{si } x\\neq 1\\\\ k-5 &amp; \\text{si } x=1\\end{cases}</span>. Hallar la ecuación de la recta tangente al gráfico de <span class=\"tex\">f</span> en <span class=\"tex\">x=2</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=x+e-4</span>",
  "sol": "En <span class=\"tex\">x=2</span> vale la fórmula <span class=\"tex\">\\frac{e^{x-1}-x}{x-1}</span>.<br>\nPunto: <span class=\"tex\">f(2)=\\frac{e^{1}-2}{1}=e-2</span>.<br>\nPendiente (cociente con <span class=\"tex\">u=e^{x-1}-x</span>, <span class=\"tex\">u'=e^{x-1}-1</span>, <span class=\"tex\">v=x-1</span>):\n<div class=\"tex\">f'(x)=\\frac{(e^{x-1}-1)(x-1)-(e^{x-1}-x)}{(x-1)^2},\\qquad f'(2)=\\frac{(e-1)\\cdot1-(e-2)}{1}=1.</div>\nRecta: <span class=\"tex\">y-(e-2)=1\\cdot(x-2)\\Rightarrow y=x-2+e-2=x+e-4</span>.<br>\nEl tema 4 tiene la misma función y la misma respuesta."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 5 · ej. 3c</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\operatorname{sen}\\left(x-\\frac{\\pi}{2}\\right)}{x-\\frac{\\pi}{2}}+\\left(x-\\frac{\\pi}{2}\\right) &amp; \\text{si } x\\neq\\frac{\\pi}{2}\\\\ 5k &amp; \\text{si } x=\\frac{\\pi}{2}\\end{cases}</span>. Hallar la pendiente de la recta tangente al gráfico de <span class=\"tex\">f</span> en <span class=\"tex\">x=\\pi</span>: <span class=\"tex\">\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f'(\\pi)=1-\\dfrac{4}{\\pi^2}</span>",
  "sol": "En <span class=\"tex\">x=\\pi</span> (distinto de <span class=\"tex\">\\frac\\pi2</span>) vale la fórmula <span class=\"tex\">\\frac{\\operatorname{sen}(x-\\frac\\pi2)}{x-\\frac\\pi2}+\\left(x-\\frac\\pi2\\right)</span>. Llamo <span class=\"tex\">u=x-\\frac\\pi2</span> (<span class=\"tex\">u'=1</span>). Cociente para el primer término y la derivada de <span class=\"tex\">u</span> es <span class=\"tex\">1</span>:\n<div class=\"tex\">f'(x)=\\frac{\\cos(u)\\cdot u-\\operatorname{sen}(u)\\cdot1}{u^2}+1.</div>\nEn <span class=\"tex\">x=\\pi</span> es <span class=\"tex\">u=\\frac\\pi2</span>, con <span class=\"tex\">\\cos\\frac\\pi2=0</span> y <span class=\"tex\">\\operatorname{sen}\\frac\\pi2=1</span>:\n<div class=\"tex\">f'(\\pi)=\\frac{0-1}{\\pi^2/4}+1=1-\\frac{4}{\\pi^2}.</div>\nEs la misma respuesta en el tema 6."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 7 · ej. 3c</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\sqrt{x+3}-2}{x-1} &amp; \\text{si } x\\neq 1\\\\ k^2 &amp; \\text{si } x=1\\end{cases}</span>. Determinar la pendiente de la recta tangente al gráfico de <span class=\"tex\">f</span> en <span class=\"tex\">x=6</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">-\\frac{1}{150}</span>",
  "sol": "En <span class=\"tex\">x=6</span> vale la fórmula <span class=\"tex\">\\frac{\\sqrt{x+3}-2}{x-1}</span>. Cociente con <span class=\"tex\">u=\\sqrt{x+3}-2</span> (<span class=\"tex\">u'=\\frac{1}{2\\sqrt{x+3}}</span>) y <span class=\"tex\">v=x-1</span> (<span class=\"tex\">v'=1</span>):\n<div class=\"tex\">f'(x)=\\frac{\\frac{1}{2\\sqrt{x+3}}(x-1)-(\\sqrt{x+3}-2)}{(x-1)^2}.</div>\nEn <span class=\"tex\">x=6</span>: <span class=\"tex\">\\sqrt{9}=3</span>, entonces <span class=\"tex\">\\frac{1}{2\\cdot3}\\cdot5=\\frac56</span> y <span class=\"tex\">\\sqrt9-2=1</span>, y el denominador es <span class=\"tex\">5^2=25</span>:\n<div class=\"tex\">f'(6)=\\frac{\\frac56-1}{25}=\\frac{-\\frac16}{25}=-\\frac{1}{150}.</div>\nEs la misma respuesta en el tema 8."
 }
]);

registerReveals('analisis-parcial', '7', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 2 · ej. 3</span>Sea <span class=\"tex\">f</span> derivable en <span class=\"tex\">x=1</span> de manera tal que <span class=\"tex\">y=8x-6</span> es la ecuación de la recta tangente al gráfico de <span class=\"tex\">f</span> en el punto <span class=\"tex\">(1,f(1))</span>. Si <span class=\"tex\">h(x)=\\ln(f(x))+e^{\\operatorname{sen}(x-1)}</span>, hallar <span class=\"tex\">h'(1)=</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">h'(1)=5</span>",
  "sol": "De la recta <span class=\"tex\">y=8x-6</span> en <span class=\"tex\">x=1</span> saco los dos datos: <span class=\"tex\">f'(1)=8</span> (la pendiente) y <span class=\"tex\">f(1)=8\\cdot1-6=2</span> (la altura de la recta en <span class=\"tex\">x=1</span>).<br>\nDerivo <span class=\"tex\">h(x)=\\ln(f(x))+e^{\\operatorname{sen}(x-1)}</span> con cadena: <span class=\"tex\">(\\ln f(x))'=\\frac{f'(x)}{f(x)}</span> y <span class=\"tex\">\\big(e^{\\operatorname{sen}(x-1)}\\big)'=e^{\\operatorname{sen}(x-1)}\\cos(x-1)</span>:\n<div class=\"tex\">h'(x)=\\frac{f'(x)}{f(x)}+e^{\\operatorname{sen}(x-1)}\\cos(x-1).</div>\nEn <span class=\"tex\">x=1</span>: <span class=\"tex\">\\operatorname{sen}0=0</span>, <span class=\"tex\">e^0=1</span> y <span class=\"tex\">\\cos0=1</span>:\n<div class=\"tex\">h'(1)=\\frac{8}{2}+1\\cdot1=5.</div>\nTema 1: la recta es <span class=\"tex\">y=4x-2</span>, entonces <span class=\"tex\">f'(1)=4</span> y <span class=\"tex\">f(1)=2</span>, y <span class=\"tex\">h'(1)=\\frac42+1=3</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 2 · ej. 4b</span>Sea <span class=\"tex\">f</span> una función derivable tal que su recta tangente en <span class=\"tex\">x=1</span> es <span class=\"tex\">y=-x+3</span> y sea <span class=\"tex\">g(x)=[f(x^3)]^2</span>. Hallar la ecuación de la recta tangente a <span class=\"tex\">g(x)</span> en <span class=\"tex\">x=1</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=-12x+16</span>",
  "sol": "De la recta <span class=\"tex\">y=-x+3</span> en <span class=\"tex\">x=1</span>: <span class=\"tex\">f'(1)=-1</span> y <span class=\"tex\">f(1)=-1+3=2</span>.<br>\nPunto de tangencia: <span class=\"tex\">g(1)=[f(1^3)]^2=[f(1)]^2=2^2=4</span>, o sea <span class=\"tex\">(1,4)</span>.<br>\nDerivada de <span class=\"tex\">g(x)=[f(x^3)]^2</span>: potencia (<span class=\"tex\">2[\\,\\cdot\\,]</span>), después <span class=\"tex\">f</span> evaluada en <span class=\"tex\">x^3</span>, después <span class=\"tex\">x^3</span> por dentro:\n<div class=\"tex\">g'(x)=2\\,f(x^3)\\cdot f'(x^3)\\cdot3x^2.</div>\nEn <span class=\"tex\">x=1</span>: <span class=\"tex\">x^3=1</span>, entonces <span class=\"tex\">g'(1)=2\\cdot f(1)\\cdot f'(1)\\cdot3=2\\cdot2\\cdot(-1)\\cdot3=-12</span>.<br>\nRecta: <span class=\"tex\">y-4=-12(x-1)\\Rightarrow y=-12x+16</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 3 · ej. 4b</span>Sea <span class=\"tex\">f</span> una función tal que <span class=\"tex\">f(2)=-1</span> y <span class=\"tex\">f'(2)=4</span> y sea <span class=\"tex\">g(x)=f(x)\\cdot e^{f(x)+1}</span>. Hallar la ecuación de la recta tangente al gráfico de <span class=\"tex\">g(x)</span> en <span class=\"tex\">x=2</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=-1</span>",
  "sol": "Datos: <span class=\"tex\">f(2)=-1</span> y <span class=\"tex\">f'(2)=4</span>.<br>\nPunto: <span class=\"tex\">g(2)=f(2)\\,e^{f(2)+1}=(-1)\\,e^{-1+1}=-1\\cdot e^0=-1</span>, o sea <span class=\"tex\">(2,-1)</span>.<br>\nDerivada (producto, y cadena en el exponente):\n<div class=\"tex\">g'(x)=f'(x)\\,e^{f(x)+1}+f(x)\\,e^{f(x)+1}\\,f'(x)=f'(x)\\,e^{f(x)+1}\\,\\big[1+f(x)\\big].</div>\nEn <span class=\"tex\">x=2</span>: <span class=\"tex\">g'(2)=4\\cdot e^{0}\\cdot[1+(-1)]=4\\cdot1\\cdot0=0</span>.<br>\nLa pendiente es <span class=\"tex\">0</span>: la recta es horizontal, <span class=\"tex\">y=-1</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 5 · ej. 4a</span>La recta tangente a la función <span class=\"tex\">f(x)</span> en <span class=\"tex\">x=3</span> es <span class=\"tex\">y=6x+9</span>. Determinar la pendiente de la recta tangente al gráfico de la función <span class=\"tex\">g(x)=\\dfrac{f(x)}{x^2}</span> en <span class=\"tex\">x=3</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">-\\frac{4}{3}</span>",
  "sol": "La recta <span class=\"tex\">y=6x+9</span> en <span class=\"tex\">x=3</span> da <span class=\"tex\">f'(3)=6</span> y <span class=\"tex\">f(3)=6\\cdot3+9=27</span>.<br>\nRegla del cociente para <span class=\"tex\">g(x)=\\frac{f(x)}{x^2}</span>:\n<div class=\"tex\">g'(x)=\\frac{f'(x)\\,x^2-f(x)\\cdot2x}{x^4}.</div>\nEn <span class=\"tex\">x=3</span>: <span class=\"tex\">g'(3)=\\frac{6\\cdot9-27\\cdot6}{81}=\\frac{54-162}{81}=\\frac{-108}{81}=-\\frac43</span>.<br>\nTema 6: la recta es <span class=\"tex\">y=6x+3</span>, entonces <span class=\"tex\">f(3)=21</span> y <span class=\"tex\">g'(3)=\\frac{54-2\\cdot3\\cdot21}{81}=\\frac{54-126}{81}=-\\frac{72}{81}=-\\frac89</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 5 · ej. 4b</span>La recta tangente a la función <span class=\"tex\">f(x)</span> en <span class=\"tex\">x=3</span> es <span class=\"tex\">y=6x+9</span>. Hallar la ecuación de la recta tangente al gráfico de la función <span class=\"tex\">g(x)=\\dfrac{f(x)}{x^2}</span> en <span class=\"tex\">x=3</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=-\\frac{4}{3}x+7</span>",
  "sol": "Datos del inciso anterior: <span class=\"tex\">f(3)=27</span> y <span class=\"tex\">g'(3)=-\\frac43</span>.<br>\nPunto: <span class=\"tex\">g(3)=\\frac{f(3)}{3^2}=\\frac{27}{9}=3</span>, o sea <span class=\"tex\">(3,3)</span>.<br>\nRecta: <span class=\"tex\">y-3=-\\frac43(x-3)\\Rightarrow y=-\\frac43x+4+3=-\\frac43x+7</span>.<br>\nTema 6: <span class=\"tex\">g(3)=\\frac{21}{9}=\\frac73</span> y <span class=\"tex\">y-\\frac73=-\\frac89(x-3)</span>, o sea <span class=\"tex\">y=-\\frac89x+5</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 7 · ej. 4b</span>Sea <span class=\"tex\">g(x)=(f\\circ f)(x)</span> donde <span class=\"tex\">f</span> es una función que verifica <span class=\"tex\">f(1)=1</span> y <span class=\"tex\">f'(1)=5</span>. Hallar la ecuación de la recta tangente al gráfico de <span class=\"tex\">g</span> en <span class=\"tex\">x=1</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=25x-24</span>",
  "sol": "Datos: <span class=\"tex\">f(1)=1</span> y <span class=\"tex\">f'(1)=5</span>.<br>\nPunto: <span class=\"tex\">g(1)=f(f(1))=f(1)=1</span>, o sea <span class=\"tex\">(1,1)</span>.<br>\nDerivada de la composición: <span class=\"tex\">g'(x)=f'(f(x))\\cdot f'(x)</span> (la derivada de la de afuera evaluada en <span class=\"tex\">f(x)</span>, por la derivada de la de adentro).<br>\nEn <span class=\"tex\">x=1</span>: <span class=\"tex\">f(1)=1</span>, entonces <span class=\"tex\">g'(1)=f'(1)\\cdot f'(1)=5\\cdot5=25</span>.<br>\nRecta: <span class=\"tex\">y-1=25(x-1)\\Rightarrow y=25x-24</span>."
 }
]);

registerExercises('analisis-parcial', '7', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 2 · ej. 4a</span>Sea <span class=\"tex\">f</span> una función derivable tal que su recta tangente en <span class=\"tex\">x=1</span> es <span class=\"tex\">y=-x+3</span> y sea <span class=\"tex\">g(x)=[f(x^3)]^2</span>. Hallar la pendiente de la recta tangente a <span class=\"tex\">g(x)</span> en <span class=\"tex\">x=1</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">-12</span>",
   "<span class=\"tex\">-6</span>",
   "<span class=\"tex\">-1</span>",
   "<span class=\"tex\">2</span>"
  ],
  "c": 0,
  "ex": "De la recta <span class=\"tex\">y=-x+3</span>: <span class=\"tex\">f'(1)=-1</span> y <span class=\"tex\">f(1)=2</span>. La derivada es <span class=\"tex\">g'(x)=2f(x^3)\\,f'(x^3)\\,3x^2</span> y en <span class=\"tex\">x=1</span>: <span class=\"tex\">2\\cdot2\\cdot(-1)\\cdot3=-12</span>. La correcta es la (A).<br>\n(B) <span class=\"tex\">-6</span>: sale si se pierde el <span class=\"tex\">2</span> que baja de la potencia, o sea <span class=\"tex\">f(1)\\cdot f'(1)\\cdot3=-6</span>.<br>\n(C) <span class=\"tex\">-1</span>: es <span class=\"tex\">f'(1)</span>, la pendiente de <span class=\"tex\">f</span>; no se aplicó la cadena ni la potencia.<br>\n(D) <span class=\"tex\">2</span>: es <span class=\"tex\">f(1)</span>, un valor de la función y no una pendiente."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 3 · ej. 4a</span>Sea <span class=\"tex\">f</span> una función tal que <span class=\"tex\">f(2)=-1</span> y <span class=\"tex\">f'(2)=4</span> y sea <span class=\"tex\">g(x)=f(x)\\cdot e^{f(x)+1}</span>. La pendiente de la recta tangente a <span class=\"tex\">g(x)</span> en <span class=\"tex\">x=2</span> es <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">4</span>",
   "<span class=\"tex\">0</span>",
   "<span class=\"tex\">-4</span>",
   "<span class=\"tex\">8</span>"
  ],
  "c": 1,
  "ex": "Con <span class=\"tex\">f(2)=-1</span> y <span class=\"tex\">f'(2)=4</span>: <span class=\"tex\">g'(x)=f'(x)e^{f(x)+1}\\,[1+f(x)]</span> y en <span class=\"tex\">x=2</span>: <span class=\"tex\">4\\cdot e^{0}\\cdot(1-1)=0</span>. La correcta es la (B).<br>\n(A) <span class=\"tex\">4</span>: es sólo el primer sumando de la regla del producto, <span class=\"tex\">f'(2)e^{0}</span>.<br>\n(C) <span class=\"tex\">-4</span>: es sólo el segundo sumando, <span class=\"tex\">f(2)e^{0}f'(2)=-4</span>. Falta sumar los dos y ahí se cancelan.<br>\n(D) <span class=\"tex\">8</span>: es la suma de los valores absolutos de los dos sumandos, <span class=\"tex\">4+4</span>, o sea un error de signo: el segundo sumando vale <span class=\"tex\">-4</span>, no <span class=\"tex\">+4</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 7 · ej. 4a</span>Sea <span class=\"tex\">g(x)=(f\\circ f)(x)</span> donde <span class=\"tex\">f</span> es una función que verifica <span class=\"tex\">f(1)=1</span> y <span class=\"tex\">f'(1)=5</span>. Calcular la pendiente de la recta tangente al gráfico de <span class=\"tex\">g</span> en <span class=\"tex\">x=1</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">5</span>",
   "<span class=\"tex\">10</span>",
   "<span class=\"tex\">25</span>",
   "<span class=\"tex\">6</span>"
  ],
  "c": 2,
  "ex": "<span class=\"tex\">g=f\\circ f</span>, entonces <span class=\"tex\">g'(x)=f'(f(x))\\,f'(x)</span>. Con <span class=\"tex\">f(1)=1</span>: <span class=\"tex\">g'(1)=f'(1)\\cdot f'(1)=5\\cdot5=25</span>. La correcta es la (C).<br>\n(A) <span class=\"tex\">5</span>: es <span class=\"tex\">f'(1)</span> sola, sin multiplicar por el factor de la cadena.<br>\n(B) <span class=\"tex\">10</span>: suma <span class=\"tex\">5+5</span> en lugar de multiplicar. La regla de la cadena multiplica.<br>\n(D) <span class=\"tex\">6</span>: mezcla un valor (<span class=\"tex\">f(1)=1</span>) con una pendiente (<span class=\"tex\">f'(1)=5</span>): <span class=\"tex\">1+5</span>."
 }
]);

registerReveals('analisis-parcial', '8', [
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 14/06/2024 · tema 7 · ej. 1</span>Sea la función <span class=\"tex\">f:D\\longrightarrow\\mathbb{R}</span>, <span class=\"tex\">f(x)=\\dfrac{\\ln(x-2)}{x-3}</span>. Determinar <span class=\"tex\">a\\in\\mathbb{R}</span> de modo que <span class=\"tex\">x=a</span> sea la ecuación de la asíntota vertical del gráfico de <span class=\"tex\">f</span>. <span class=\"tex\">a=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=2</span>",
  "sol": "Dominio: el logaritmo pide <span class=\"tex\">x-2&gt;0</span> y el denominador pide <span class=\"tex\">x\\neq3</span>. Entonces <span class=\"tex\">\\operatorname{Dom}f=(2,3)\\cup(3,+\\infty)</span>.<br>\nCandidatos a vertical: el borde <span class=\"tex\">x=2</span> y el punto <span class=\"tex\">x=3</span>.<br>\nEn <span class=\"tex\">x=2</span> (sólo por derecha): <span class=\"tex\">\\ln(x-2)\\to-\\infty</span> y <span class=\"tex\">x-3\\to-1</span>, entonces <span class=\"tex\">\\lim_{x\\to2^+}\\frac{\\ln(x-2)}{x-3}=\\frac{-\\infty}{-1}=+\\infty</span>. Hay asíntota vertical <span class=\"tex\">x=2</span>.<br>\nEn <span class=\"tex\">x=3</span>: <span class=\"tex\">\\frac{\\ln(1)}{0}=\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{1/(x-2)}{1}\\to1</span>. El límite es finito, así que <span class=\"tex\">x=3</span> <b>no</b> es asíntota.<br>\nEntonces <span class=\"tex\">a=2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 1 · ej. 1a</span>Determinar las ecuaciones de todas las asíntotas de la función <span class=\"tex\">f(x)=\\dfrac{5x^3+15x^2}{x^2-9}</span>. Asíntotas verticales: ............... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x=3</span> (horizontal no tiene)",
  "sol": "Factorizo: <span class=\"tex\">f(x)=\\frac{5x^3+15x^2}{x^2-9}=\\frac{5x^2(x+3)}{(x-3)(x+3)}</span>. El denominador se anula en <span class=\"tex\">x=3</span> y en <span class=\"tex\">x=-3</span>.<br>\nEn <span class=\"tex\">x=3</span>: el numerador <span class=\"tex\">5\\cdot9\\cdot6=270\\neq0</span> y el denominador tiende a <span class=\"tex\">0</span>, entonces <span class=\"tex\">\\lim_{x\\to3}f(x)=\\infty</span>. Hay asíntota vertical <span class=\"tex\">x=3</span>.<br>\nEn <span class=\"tex\">x=-3</span>: se cancela el factor <span class=\"tex\">(x+3)</span>, queda <span class=\"tex\">\\frac{5x^2}{x-3}\\to\\frac{45}{-6}=-\\frac{15}{2}</span>. Límite finito: <b>no</b> hay asíntota ahí (es un agujero).<br>\nAsíntotas verticales: sólo <span class=\"tex\">x=3</span>. (Tema 2, con <span class=\"tex\">6x^3+18x^2</span>: también sólo <span class=\"tex\">x=3</span>.)"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 1 · ej. 1b</span>Determinar las ecuaciones de todas las asíntotas de la función <span class=\"tex\">f(x)=\\dfrac{5x^3+15x^2}{x^2-9}</span>. Asíntotas horizontales y/o oblicuas: ............... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=5x+15</span>",
  "sol": "El numerador tiene grado 3 y el denominador grado 2: <span class=\"tex\">\\lim_{x\\to\\pm\\infty}f(x)=\\pm\\infty</span>, así que no hay horizontales. Como el grado del numerador es uno más, puede haber oblicua <span class=\"tex\">y=mx+n</span>.<br>\nPendiente: <span class=\"tex\">m=\\lim_{x\\to\\infty}\\frac{f(x)}{x}=\\lim_{x\\to\\infty}\\frac{5x^3+15x^2}{x^3-9x}=5</span>.<br>\nOrdenada: <span class=\"tex\">n=\\lim_{x\\to\\infty}\\big(f(x)-5x\\big)=\\lim_{x\\to\\infty}\\frac{5x^3+15x^2-5x(x^2-9)}{x^2-9}=\\lim_{x\\to\\infty}\\frac{15x^2+45x}{x^2-9}=15</span>.<br>\n(Se llega a lo mismo dividiendo: <span class=\"tex\">5x^3+15x^2=(x^2-9)(5x+15)+45x+135</span>.)<br>\nLa asíntota oblicua es <span class=\"tex\">y=5x+15</span> (la misma cuenta en <span class=\"tex\">\\pm\\infty</span>). En el tema 2 es <span class=\"tex\">y=6x+18</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 12/11/2024 · tema 7 · ej. 4</span>Determinar todas las asíntotas verticales de la función <span class=\"tex\">f(x)=\\dfrac{\\ln(x^2-3x+2)}{x+1}</span>. Asíntotas: ........... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x=-1,\\ x=1,\\ x=2</span>",
  "sol": "Dominio: el logaritmo pide <span class=\"tex\">x^2-3x+2&gt;0</span>, o sea <span class=\"tex\">(x-1)(x-2)&gt;0</span>, que se cumple si <span class=\"tex\">x&lt;1</span> o <span class=\"tex\">x&gt;2</span>. Además <span class=\"tex\">x\\neq-1</span>. Entonces <span class=\"tex\">\\operatorname{Dom}f=(-\\infty,-1)\\cup(-1,1)\\cup(2,+\\infty)</span>.<br>\nCandidatos: <span class=\"tex\">x=-1</span> (denominador cero) y los bordes del dominio <span class=\"tex\">x=1</span> y <span class=\"tex\">x=2</span>.<br>\n<span class=\"tex\">x=-1</span>: el numerador tiende a <span class=\"tex\">\\ln(1+3+2)=\\ln6\\neq0</span> y el denominador a <span class=\"tex\">0</span>, entonces <span class=\"tex\">f\\to\\pm\\infty</span>. Es asíntota vertical.<br>\n<span class=\"tex\">x=1</span> (por izquierda): <span class=\"tex\">x^2-3x+2\\to0^+</span>, <span class=\"tex\">\\ln\\to-\\infty</span> y el denominador tiende a <span class=\"tex\">2</span>: <span class=\"tex\">f\\to-\\infty</span>. Es asíntota vertical.<br>\n<span class=\"tex\">x=2</span> (por derecha): <span class=\"tex\">x^2-3x+2\\to0^+</span>, <span class=\"tex\">\\ln\\to-\\infty</span> y el denominador tiende a <span class=\"tex\">3</span>: <span class=\"tex\">f\\to-\\infty</span>. Es asíntota vertical.<br>\nAsíntotas verticales: <span class=\"tex\">x=-1</span>, <span class=\"tex\">x=1</span> y <span class=\"tex\">x=2</span>."
 }
]);

registerExercises('analisis-parcial', '8', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 07/05/2024 · tema 2 · ej. 4a</span><span class=\"tex\">f:D\\longrightarrow\\mathbb{R}</span> dada por <span class=\"tex\">f(x)=x^2+\\dfrac{2}{x}</span> entonces: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">y=0</span> es asíntota horizontal",
   "<span class=\"tex\">f</span> no tiene asíntotas",
   "<span class=\"tex\">y=x</span> es asíntota oblicua",
   "<span class=\"tex\">x=0</span> es asíntota vertical"
  ],
  "c": 3,
  "ex": "<span class=\"tex\">\\operatorname{Dom}f=\\mathbb{R}-\\{0\\}</span>. Cuando <span class=\"tex\">x\\to0^{\\pm}</span>, <span class=\"tex\">\\frac2x\\to\\pm\\infty</span> y <span class=\"tex\">x^2\\to0</span>, así que <span class=\"tex\">f\\to\\pm\\infty</span> y <span class=\"tex\">x=0</span> es asíntota vertical. La correcta es la (D).<br>\n(A) <span class=\"tex\">y=0</span> sería horizontal si <span class=\"tex\">f\\to0</span> en el infinito, pero <span class=\"tex\">f(x)\\to+\\infty</span> porque <span class=\"tex\">x^2</span> domina.<br>\n(B) \"No tiene asíntotas\" es falso: tiene la vertical <span class=\"tex\">x=0</span>.<br>\n(C) <span class=\"tex\">y=x</span> como oblicua exigiría <span class=\"tex\">\\lim\\frac{f(x)}{x}=1</span>, pero <span class=\"tex\">\\frac{f(x)}{x}=x+\\frac{2}{x^2}\\to\\infty</span>: la parábola crece más rápido que cualquier recta.<br>\n(En el tema 1 las mismas opciones están en otro orden y la correcta es la misma.)"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 14/06/2024 · tema 7 · ej. 2a</span>Sea la función <span class=\"tex\">f:D\\longrightarrow\\mathbb{R}</span>, dada por <span class=\"tex\">f(x)=-e^{-2(x-3)^2}+2</span> entonces: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">y=2</span> es asíntota horizontal",
   "<span class=\"tex\">x=0</span> es asíntota vertical",
   "<span class=\"tex\">f</span> no tiene asíntotas",
   "<span class=\"tex\">y=0</span> es asíntota horizontal"
  ],
  "c": 0,
  "ex": "<span class=\"tex\">\\operatorname{Dom}f=\\mathbb{R}</span>. Cuando <span class=\"tex\">x\\to\\pm\\infty</span>, <span class=\"tex\">(x-3)^2\\to\\infty</span>, entonces <span class=\"tex\">e^{-2(x-3)^2}\\to0</span> y <span class=\"tex\">f(x)\\to-0+2=2</span>. Hay asíntota horizontal <span class=\"tex\">y=2</span> de los dos lados. La correcta es la (A).<br>\n(B) <span class=\"tex\">x=0</span> vertical: <span class=\"tex\">f</span> es continua en todo <span class=\"tex\">\\mathbb{R}</span>, no puede explotar en ningún punto.<br>\n(C) \"No tiene asíntotas\" es falso, tiene la horizontal <span class=\"tex\">y=2</span>.<br>\n(D) <span class=\"tex\">y=0</span>: es el límite de la exponencial sola, pero a <span class=\"tex\">f</span> hay que sumarle <span class=\"tex\">2</span> y restarle ese término: <span class=\"tex\">f\\to2</span>, no <span class=\"tex\">0</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 3 · ej. 5a</span>Sea la función <span class=\"tex\">f(x)=\\dfrac{6x}{16x^2+1}</span>. Sobre las asíntotas: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">y=0</span> es asíntota horizontal",
   "no tiene asíntotas",
   "<span class=\"tex\">x=0</span> es asíntota horizontal",
   "<span class=\"tex\">y=x</span> es asíntota oblicua"
  ],
  "c": 0,
  "ex": "<span class=\"tex\">\\operatorname{Dom}f=\\mathbb{R}</span> (el denominador <span class=\"tex\">16x^2+1</span> es siempre positivo, no hay vertical). El numerador tiene grado 1 y el denominador grado 2, así que <span class=\"tex\">\\lim_{x\\to\\pm\\infty}f(x)=0</span> y <span class=\"tex\">y=0</span> es asíntota horizontal. La correcta es la (A).<br>\n(B) \"No tiene asíntotas\" es falso por la horizontal.<br>\n(C) <span class=\"tex\">x=0</span> es una recta vertical, nunca una asíntota horizontal (las horizontales son <span class=\"tex\">y=L</span>).<br>\n(D) Oblicua <span class=\"tex\">y=x</span>: exigiría <span class=\"tex\">\\frac{f(x)}{x}\\to1</span>, pero <span class=\"tex\">\\frac{f(x)}{x}=\\frac{6}{16x^2+1}\\to0</span>. (Tema 4: mismas opciones en otro orden.)"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 5 · ej. 5a</span>Sea la función <span class=\"tex\">f(x)=\\sqrt{x}\\,e^{-36x^2+2}</span>. Sobre las asíntotas: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">x=0</span> es asíntota vertical",
   "<span class=\"tex\">y=x</span> es asíntota oblicua",
   "<span class=\"tex\">y=0</span> es asíntota horizontal",
   "no tiene asíntotas"
  ],
  "c": 2,
  "ex": "<span class=\"tex\">\\operatorname{Dom}f=[0,+\\infty)</span> (por la raíz). En <span class=\"tex\">+\\infty</span>: <span class=\"tex\">f(x)=\\frac{\\sqrt{x}}{e^{36x^2-2}}</span> y la exponencial crece mucho más rápido que <span class=\"tex\">\\sqrt{x}</span> (por L'Hôpital: <span class=\"tex\">\\frac{1/(2\\sqrt{x})}{72x\\,e^{36x^2-2}}\\to0</span>). Entonces <span class=\"tex\">y=0</span> es asíntota horizontal. La correcta es la (C).<br>\n(A) <span class=\"tex\">x=0</span> vertical: <span class=\"tex\">f(0)=0</span> es finito y <span class=\"tex\">f</span> es continua en <span class=\"tex\">0</span> por derecha, no hay asíntota.<br>\n(B) <span class=\"tex\">y=x</span> oblicua: como <span class=\"tex\">f\\to0</span>, hay horizontal; y además <span class=\"tex\">\\frac{f(x)}{x}\\to0\\neq1</span>.<br>\n(D) \"No tiene asíntotas\" es falso por la horizontal."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 2 · ej. 5a</span>Dada <span class=\"tex\">f(x)=(x^2-24)e^{x+7}</span>. Sobre las asíntotas: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "no tiene asíntotas",
   "<span class=\"tex\">y=x</span> es asíntota oblicua",
   "<span class=\"tex\">x=\\sqrt{24}</span> es asíntota vertical",
   "<span class=\"tex\">y=0</span> es asíntota horizontal"
  ],
  "c": 3,
  "ex": "<span class=\"tex\">\\operatorname{Dom}f=\\mathbb{R}</span>. En <span class=\"tex\">-\\infty</span>: <span class=\"tex\">(x^2-24)e^{x+7}</span> es un polinomio por una exponencial que tiende a <span class=\"tex\">0</span>, y la exponencial gana: <span class=\"tex\">f\\to0</span>. Hay asíntota horizontal <span class=\"tex\">y=0</span> (sólo de ese lado: en <span class=\"tex\">+\\infty</span>, <span class=\"tex\">f\\to+\\infty</span>). La correcta es la (D).<br>\n(A) \"No tiene asíntotas\" es falso por la horizontal en <span class=\"tex\">-\\infty</span>.<br>\n(B) Oblicua <span class=\"tex\">y=x</span>: en <span class=\"tex\">+\\infty</span>, <span class=\"tex\">\\frac{f(x)}{x}\\to\\infty</span>, y en <span class=\"tex\">-\\infty</span> ya hay horizontal.<br>\n(C) <span class=\"tex\">x=\\sqrt{24}</span> es un cero del numerador: ahí <span class=\"tex\">f(\\sqrt{24})=0</span> y la función es continua. No es vertical."
 }
]);

registerReveals('analisis-parcial', '9', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 2 · ej. 5b</span>Sea la función definida por <span class=\"tex\">f(x)=\\dfrac{x^2-4}{x^2+kx+4}</span>. Dar las ecuaciones de TODAS las asíntotas verticales para el caso <span class=\"tex\">k=5</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x=-4</span> y <span class=\"tex\">x=-1</span>",
  "sol": "Con <span class=\"tex\">k=5</span>: <span class=\"tex\">f(x)=\\frac{x^2-4}{x^2+5x+4}</span>.<br>\nFactorizo el denominador: <span class=\"tex\">x^2+5x+4=(x+4)(x+1)</span>, que se anula en <span class=\"tex\">x=-4</span> y <span class=\"tex\">x=-1</span>.<br>\nEl numerador <span class=\"tex\">x^2-4=(x-2)(x+2)</span> se anula en <span class=\"tex\">2</span> y <span class=\"tex\">-2</span>, así que no cancela ninguno de esos factores. Entonces:\n<div class=\"tex\">\\lim_{x\\to-4}f(x)=\\frac{12}{0}=\\pm\\infty,\\qquad\\lim_{x\\to-1}f(x)=\\frac{-3}{0}=\\pm\\infty.</div>\nHay dos asíntotas verticales: <span class=\"tex\">x=-4</span> y <span class=\"tex\">x=-1</span>. (Los signos: por ejemplo, <span class=\"tex\">\\lim_{x\\to-4^+}f=-\\infty</span> y <span class=\"tex\">\\lim_{x\\to-4^-}f=+\\infty</span>, porque cerca de <span class=\"tex\">-4</span> el numerador vale casi <span class=\"tex\">12</span> y el factor <span class=\"tex\">(x+1)</span> casi <span class=\"tex\">-3</span>.)<br>\nEs la misma respuesta en el tema 1."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 3 · ej. 5a</span>Hallar <span class=\"tex\">a</span> y <span class=\"tex\">b</span> sabiendo que <span class=\"tex\">f(x)=\\dfrac{ax^2+bx}{2x-1}</span> tiene una asíntota oblicua con pendiente <span class=\"tex\">m=3</span> y su gráfico pasa por <span class=\"tex\">(2,10)</span>. <span class=\"tex\">a=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=6</span>",
  "sol": "La pendiente de la asíntota oblicua es\n<div class=\"tex\">m=\\lim_{x\\to\\infty}\\frac{f(x)}{x}=\\lim_{x\\to\\infty}\\frac{ax^2+bx}{x(2x-1)}=\\lim_{x\\to\\infty}\\frac{ax^2+bx}{2x^2-x}=\\frac a2.</div>\nTiene que ser <span class=\"tex\">m=3</span>: <span class=\"tex\">\\frac a2=3\\Rightarrow a=6</span>.<br>\nTema 4 (<span class=\"tex\">m=4</span>): <span class=\"tex\">\\frac a2=4</span> y <span class=\"tex\">a=8</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 3 · ej. 5b</span>Hallar <span class=\"tex\">a</span> y <span class=\"tex\">b</span> sabiendo que <span class=\"tex\">f(x)=\\dfrac{ax^2+bx}{2x-1}</span> tiene una asíntota oblicua con pendiente <span class=\"tex\">m=3</span> y su gráfico pasa por <span class=\"tex\">(2,10)</span>. <span class=\"tex\">b=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">b=3</span>",
  "sol": "Con <span class=\"tex\">a=6</span> del inciso anterior, <span class=\"tex\">f(x)=\\frac{6x^2+bx}{2x-1}</span>. La gráfica pasa por <span class=\"tex\">(2,10)</span>, o sea <span class=\"tex\">f(2)=10</span>:\n<div class=\"tex\">f(2)=\\frac{6\\cdot4+2b}{2\\cdot2-1}=\\frac{24+2b}{3}=10\\Rightarrow24+2b=30\\Rightarrow b=3.</div>\nVerificación: con <span class=\"tex\">b=3</span>, <span class=\"tex\">\\frac{6\\cdot4+6}{3}=10</span>. Sirve.<br>\nTema 4: con <span class=\"tex\">a=8</span>, <span class=\"tex\">\\frac{32+2b}{3}=10</span> da <span class=\"tex\">b=-1</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 7 · ej. 5a</span>Sea la función <span class=\"tex\">f(x)=\\dfrac{ax^2+1}{x+b}</span>. Determinar <span class=\"tex\">a</span> y <span class=\"tex\">b</span> para que la recta <span class=\"tex\">y=2x-4</span> sea una asíntota oblicua de la función. Hallar <span class=\"tex\">a</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">a=2</span>",
  "sol": "Si <span class=\"tex\">y=2x-4</span> es asíntota oblicua, la pendiente es <span class=\"tex\">m=2</span>:\n<div class=\"tex\">m=\\lim_{x\\to\\infty}\\frac{f(x)}{x}=\\lim_{x\\to\\infty}\\frac{ax^2+1}{x(x+b)}=\\lim_{x\\to\\infty}\\frac{ax^2+1}{x^2+bx}=a.</div>\nEntonces <span class=\"tex\">a=2</span>.<br>\nTema 8 (recta <span class=\"tex\">y=3x+9</span>): <span class=\"tex\">a=3</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 7 · ej. 5b</span>Sea la función <span class=\"tex\">f(x)=\\dfrac{ax^2+1}{x+b}</span>. Determinar <span class=\"tex\">a</span> y <span class=\"tex\">b</span> para que la recta <span class=\"tex\">y=2x-4</span> sea una asíntota oblicua de la función. Hallar <span class=\"tex\">b</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">b=2</span>",
  "sol": "Con <span class=\"tex\">a=2</span>, <span class=\"tex\">f(x)=\\frac{2x^2+1}{x+b}</span>. La ordenada de la asíntota es\n<div class=\"tex\">n=\\lim_{x\\to\\infty}\\big(f(x)-2x\\big)=\\lim_{x\\to\\infty}\\frac{2x^2+1-2x(x+b)}{x+b}=\\lim_{x\\to\\infty}\\frac{1-2bx}{x+b}=-2b.</div>\nTiene que ser <span class=\"tex\">n=-4</span>: <span class=\"tex\">-2b=-4\\Rightarrow b=2</span>.<br>\nTema 8 (recta <span class=\"tex\">y=3x+9</span>, con <span class=\"tex\">a=3</span>): <span class=\"tex\">n=\\lim\\frac{3x^2+1-3x(x+b)}{x+b}=-3b=9</span>, entonces <span class=\"tex\">b=-3</span>."
 }
]);

registerExercises('analisis-parcial', '9', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 2 · ej. 5a</span>Sea la función definida por <span class=\"tex\">f(x)=\\dfrac{x^2-4}{x^2+kx+4}</span>. Determinar el conjunto de valores de <span class=\"tex\">k\\in\\mathbb{R}</span> para los cuales la función **no tiene asíntotas verticales**. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">k\\in(-\\infty,-4)\\cup(4,+\\infty)</span>",
   "<span class=\"tex\">k\\in\\{-4,4\\}</span>",
   "<span class=\"tex\">k\\in(-4,4)</span>",
   "<span class=\"tex\">k\\in[-2,2]</span>"
  ],
  "c": 2,
  "ex": "Para que no haya asíntotas verticales el denominador <span class=\"tex\">x^2+kx+4</span> no puede anularse en ningún punto del dominio, o sea no debe tener raíces reales: discriminante <span class=\"tex\">k^2-16&lt;0\\Rightarrow|k|&lt;4\\Rightarrow k\\in(-4,4)</span>. La correcta es la (C).<br>\nFalta revisar si hay valores de <span class=\"tex\">k</span> con raíces reales que cancele el numerador <span class=\"tex\">(x-2)(x+2)</span>. Eso exigiría que el denominador sea <span class=\"tex\">(x-2)(x+2)</span>, pero su término independiente es <span class=\"tex\">4</span> y no <span class=\"tex\">-4</span>. Las raíces <span class=\"tex\">2</span> o <span class=\"tex\">-2</span> aparecen con <span class=\"tex\">k=-4</span> o <span class=\"tex\">k=4</span>, y ahí el denominador es <span class=\"tex\">(x\\mp2)^2</span> y el numerador cancela sólo un factor. No hay casos extra.<br>\n(A) <span class=\"tex\">|k|&gt;4</span>: ahí el discriminante es positivo, hay dos raíces reales y por lo tanto <b>dos</b> asíntotas.<br>\n(B) <span class=\"tex\">k=\\pm4</span>: queda una raíz doble. Por ejemplo con <span class=\"tex\">k=4</span>, <span class=\"tex\">f=\\frac{x-2}{x+2}</span> tiene asíntota vertical en <span class=\"tex\">x=-2</span>.<br>\n(D) <span class=\"tex\">[-2,2]</span>: todos esos valores sirven, pero también sirven <span class=\"tex\">k=3</span> o <span class=\"tex\">k=-3.5</span>. Es una parte del conjunto pedido."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 5 · ej. 5</span>Sea la función <span class=\"tex\">f:\\mathbb{D}\\to\\mathbb{R}</span> definida por <span class=\"tex\">f(x)=\\dfrac{ax^2+e^x}{4x^2-1}</span>. Determine los valores reales de <span class=\"tex\">a</span> y <span class=\"tex\">b</span> sabiendo que la función posee una asíntota horizontal en <span class=\"tex\">y=2</span> cuando <span class=\"tex\">x\\to-\\infty</span> y que el gráfico de <span class=\"tex\">f</span> pasa por el punto <span class=\"tex\">(0,b)</span>. <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "opts": [
   "<span class=\"tex\">a=8</span> y <span class=\"tex\">b=-1</span>",
   "<span class=\"tex\">a=2</span> y <span class=\"tex\">b=-1</span>",
   "<span class=\"tex\">a=8</span> y <span class=\"tex\">b=1</span>",
   "<span class=\"tex\">a=2</span> y <span class=\"tex\">b=0</span>"
  ],
  "c": 0,
  "ex": "Cuando <span class=\"tex\">x\\to-\\infty</span>, <span class=\"tex\">e^{x}\\to0</span> y el cociente depende de los términos de grado 2: <span class=\"tex\">\\lim_{x\\to-\\infty}\\frac{ax^2+e^x}{4x^2-1}=\\frac a4</span>. Para que la asíntota sea <span class=\"tex\">y=2</span>: <span class=\"tex\">\\frac a4=2\\Rightarrow a=8</span>.<br>\nCon <span class=\"tex\">a=8</span>, la gráfica pasa por <span class=\"tex\">(0,b)</span>: <span class=\"tex\">b=f(0)=\\frac{8\\cdot0+e^0}{4\\cdot0-1}=\\frac{1}{-1}=-1</span>. La correcta es la (A): <span class=\"tex\">a=8</span> y <span class=\"tex\">b=-1</span>.<br>\n(B) <span class=\"tex\">a=2</span>, <span class=\"tex\">b=-1</span>: toma el valor <span class=\"tex\">y=2</span> de la asíntota como si fuera <span class=\"tex\">a</span>, sin pasar por el límite <span class=\"tex\">\\frac a4</span>.<br>\n(C) <span class=\"tex\">a=8</span>, <span class=\"tex\">b=1</span>: calcula bien <span class=\"tex\">a</span>, pero pierde el signo del denominador: <span class=\"tex\">4\\cdot0-1=-1</span>, no <span class=\"tex\">+1</span>.<br>\n(D) <span class=\"tex\">a=2</span>, <span class=\"tex\">b=0</span>: se equivoca en <span class=\"tex\">a</span> y además supone <span class=\"tex\">e^0=0</span> en el numerador."
 }
]);

registerReveals('analisis-parcial', '10', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 3 · ej. 5d</span>Sea la función <span class=\"tex\">f(x)=\\dfrac{6x}{16x^2+1}</span>. La imagen de <span class=\"tex\">f</span> es: ..... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\left[f\\!\\left(-\\dfrac{1}{4}\\right);\\,f\\!\\left(\\dfrac{1}{4}\\right)\\right]</span>",
  "sol": "Ya sé que <span class=\"tex\">f(x)=\\frac{6x}{16x^2+1}</span> tiene dominio <span class=\"tex\">\\mathbb{R}</span>, un mínimo en <span class=\"tex\">x=-\\frac14</span> y un máximo en <span class=\"tex\">x=\\frac14</span> (ítems 5b y 5c).<br>\nValores en los extremos: <span class=\"tex\">f\\left(\\frac14\\right)=\\frac{6/4}{16/16+1}=\\frac{3/2}{2}=\\frac34</span> y <span class=\"tex\">f\\left(-\\frac14\\right)=-\\frac34</span>.<br>\nLímites en el infinito: <span class=\"tex\">\\lim_{x\\to\\pm\\infty}f(x)=0</span>, que está entre <span class=\"tex\">-\\frac34</span> y <span class=\"tex\">\\frac34</span>.<br>\n<span class=\"tex\">f</span> es continua y tiene una forma de \"ola\": viene de <span class=\"tex\">0</span> en <span class=\"tex\">-\\infty</span>, baja hasta <span class=\"tex\">-\\frac34</span> (mínimo), sube hasta <span class=\"tex\">\\frac34</span> (máximo) y vuelve a <span class=\"tex\">0</span> en <span class=\"tex\">+\\infty</span>. Por continuidad toma todos los valores entre el mínimo y el máximo, y nunca los supera.<br>\n<div class=\"tex\">\\operatorname{Im}(f)=\\left[f\\left(-\\tfrac14\\right);\\,f\\left(\\tfrac14\\right)\\right]=\\left[-\\tfrac34;\\,\\tfrac34\\right].</div>"
 }
]);

registerExercises('analisis-parcial', '10', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 07/05/2024 · tema 2 · ej. 4b</span><span class=\"tex\">f:D\\longrightarrow\\mathbb{R}</span> dada por <span class=\"tex\">f(x)=x^2+\\dfrac{2}{x}</span> entonces: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">(-\\infty;0)</span> y en <span class=\"tex\">(0;1)</span>",
   "<span class=\"tex\">f</span> crece en <span class=\"tex\">(-\\infty;0)</span>",
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">(-\\infty;1)</span>",
   "<span class=\"tex\">f</span> crece en <span class=\"tex\">(0;+\\infty)</span>"
  ],
  "c": 0,
  "ex": "<span class=\"tex\">\\operatorname{Dom}f=\\mathbb{R}-\\{0\\}</span>. Derivada: <span class=\"tex\">f'(x)=2x-\\frac{2}{x^2}=\\frac{2(x^3-1)}{x^2}</span>. Se anula sólo en <span class=\"tex\">x=1</span>. Como <span class=\"tex\">x^2&gt;0</span>, el signo es el de <span class=\"tex\">x^3-1</span>: negativo para <span class=\"tex\">x&lt;1</span> (sin contar el <span class=\"tex\">0</span>) y positivo para <span class=\"tex\">x&gt;1</span>. Entonces <span class=\"tex\">f</span> decrece en <span class=\"tex\">(-\\infty;0)</span> y en <span class=\"tex\">(0;1)</span> y crece en <span class=\"tex\">(1;+\\infty)</span>. La correcta es la (A).<br>\n(B) crece en <span class=\"tex\">(-\\infty;0)</span>: es al revés, ahí <span class=\"tex\">f'&lt;0</span>.<br>\n(C) decrece en <span class=\"tex\">(-\\infty;1)</span>: es un intervalo que contiene al <span class=\"tex\">0</span>, que no está en el dominio; la función \"salta\" de <span class=\"tex\">-\\infty</span> a <span class=\"tex\">+\\infty</span> en <span class=\"tex\">x=0</span> y no se puede decir que decrezca a través de ese punto.<br>\n(D) crece en <span class=\"tex\">(0;+\\infty)</span>: decrece en <span class=\"tex\">(0;1)</span>, así que no crece en todo ese intervalo."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 07/05/2024 · tema 2 · ej. 4c</span><span class=\"tex\">f:D\\longrightarrow\\mathbb{R}</span> dada por <span class=\"tex\">f(x)=x^2+\\dfrac{2}{x}</span> entonces: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "en <span class=\"tex\">x=0</span> hay un mínimo relativo",
   "en <span class=\"tex\">x=-1</span> hay un máximo relativo",
   "en <span class=\"tex\">x=1</span> hay un mínimo relativo",
   "en <span class=\"tex\">x=1</span> hay un máximo relativo"
  ],
  "c": 2,
  "ex": "El único punto crítico es <span class=\"tex\">x=1</span> y <span class=\"tex\">f'</span> pasa de negativa a positiva (decrece y después crece): hay un <b>mínimo relativo</b> en <span class=\"tex\">x=1</span>, con <span class=\"tex\">f(1)=3</span>. La correcta es la (C).<br>\n(A) <span class=\"tex\">x=0</span> no pertenece al dominio, no puede haber un extremo ahí.<br>\n(B) <span class=\"tex\">x=-1</span>: <span class=\"tex\">f'(-1)=\\frac{2(-1-1)}{1}=-4\\neq0</span>, no es punto crítico.<br>\n(D) máximo en <span class=\"tex\">x=1</span>: es el signo contrario al que da el estudio. (La resolución escrita por la cátedra dice \"máximo\", pero es un error de redacción: con su propio estudio de signos sale un mínimo.)"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 07/05/2024 · tema 2 · ej. 4d</span><span class=\"tex\">f:D\\longrightarrow\\mathbb{R}</span> dada por <span class=\"tex\">f(x)=x^2+\\dfrac{2}{x}</span>. La imagen de <span class=\"tex\">f</span> es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">[3;+\\infty)</span>",
   "<span class=\"tex\">\\mathbb{R}</span>",
   "<span class=\"tex\">(1;+\\infty)</span>",
   "<span class=\"tex\">(0;+\\infty)</span>"
  ],
  "c": 1,
  "ex": "Hay que estudiar los dos pedazos del dominio.<br>\nEn <span class=\"tex\">(0;+\\infty)</span>: <span class=\"tex\">f</span> viene de <span class=\"tex\">+\\infty</span> (cuando <span class=\"tex\">x\\to0^+</span>, <span class=\"tex\">\\frac2x\\to+\\infty</span>), baja hasta el mínimo <span class=\"tex\">f(1)=3</span> y vuelve a subir a <span class=\"tex\">+\\infty</span>: toma todos los valores de <span class=\"tex\">[3;+\\infty)</span>.<br>\nEn <span class=\"tex\">(-\\infty;0)</span>: <span class=\"tex\">f</span> decrece, con <span class=\"tex\">\\lim_{x\\to-\\infty}f=+\\infty</span> y <span class=\"tex\">\\lim_{x\\to0^-}f=-\\infty</span>; por continuidad toma todos los valores reales.<br>\nLa unión es <span class=\"tex\">\\mathbb{R}</span>. La correcta es la (B).<br>\n(A) <span class=\"tex\">[3;+\\infty)</span> es sólo la imagen de la rama <span class=\"tex\">x&gt;0</span>.<br>\n(C) <span class=\"tex\">(1;+\\infty)</span> no tiene ninguna justificación: ni el mínimo es 1, ni faltan los valores de la rama negativa.<br>\n(D) <span class=\"tex\">(0;+\\infty)</span> es falso: por ejemplo <span class=\"tex\">f(-1)=1-2=-1&lt;0</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 3 · ej. 5b</span>Sea la función <span class=\"tex\">f(x)=\\dfrac{6x}{16x^2+1}</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">f</span> crece en <span class=\"tex\">\\left(-\\dfrac{1}{4};\\,4\\right)</span>",
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">(0;+\\infty)</span>",
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">\\left(-\\infty;-\\dfrac{1}{4}\\right)</span>",
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">\\left(-\\infty;\\dfrac{1}{4}\\right)</span>"
  ],
  "c": 2,
  "ex": "<span class=\"tex\">f'(x)=\\frac{6(16x^2+1)-6x\\cdot32x}{(16x^2+1)^2}=\\frac{6-96x^2}{(16x^2+1)^2}=\\frac{6(1-16x^2)}{(16x^2+1)^2}</span>. Se anula en <span class=\"tex\">x=\\pm\\frac14</span>. El denominador es positivo, así que <span class=\"tex\">f'&gt;0</span> si <span class=\"tex\">|x|&lt;\\frac14</span> y <span class=\"tex\">f'&lt;0</span> si <span class=\"tex\">|x|&gt;\\frac14</span>. Entonces <span class=\"tex\">f</span> decrece en <span class=\"tex\">\\left(-\\infty;-\\frac14\\right)</span> y en <span class=\"tex\">\\left(\\frac14;+\\infty\\right)</span>, y crece en <span class=\"tex\">\\left(-\\frac14;\\frac14\\right)</span>. La correcta es la (C).<br>\n(A) crece en <span class=\"tex\">\\left(-\\frac14;4\\right)</span>: sólo crece hasta <span class=\"tex\">\\frac14</span>; entre <span class=\"tex\">\\frac14</span> y <span class=\"tex\">4</span> decrece.<br>\n(B) decrece en <span class=\"tex\">(0;+\\infty)</span>: entre <span class=\"tex\">0</span> y <span class=\"tex\">\\frac14</span> crece.<br>\n(D) decrece en <span class=\"tex\">\\left(-\\infty;\\frac14\\right)</span>: en <span class=\"tex\">\\left(-\\frac14;\\frac14\\right)</span> crece."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 3 · ej. 5c</span>Sea la función <span class=\"tex\">f(x)=\\dfrac{6x}{16x^2+1}</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "en <span class=\"tex\">x=4</span> hay un máximo relativo de <span class=\"tex\">f</span>",
   "en <span class=\"tex\">x=\\dfrac{1}{4}</span> hay un mínimo relativo de <span class=\"tex\">f</span>",
   "en <span class=\"tex\">x=0</span> hay un mínimo relativo de <span class=\"tex\">f</span>",
   "en <span class=\"tex\">x=\\dfrac{1}{4}</span> hay un máximo relativo de <span class=\"tex\">f</span>"
  ],
  "c": 3,
  "ex": "Con <span class=\"tex\">f'=\\frac{6(1-16x^2)}{(16x^2+1)^2}</span>: en <span class=\"tex\">x=\\frac14</span> la derivada pasa de positiva a negativa, entonces hay un <b>máximo relativo</b> (y en <span class=\"tex\">x=-\\frac14</span> un mínimo). La correcta es la (D).<br>\n(A) <span class=\"tex\">x=4</span>: <span class=\"tex\">f'(4)\\neq0</span>, no es punto crítico.<br>\n(B) mínimo en <span class=\"tex\">x=\\frac14</span>: es el signo opuesto, ahí hay un máximo.<br>\n(C) mínimo en <span class=\"tex\">x=0</span>: <span class=\"tex\">f'(0)=6\\neq0</span> (en <span class=\"tex\">x=0</span> la función está creciendo), no es punto crítico."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 12/11/2024 · tema 7 · ej. 6a</span>Sea <span class=\"tex\">f(x)=\\dfrac{e^{2x}}{9x^2+2}</span>. Sobre intervalos de crecimiento y decrecimiento: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "crece en el intervalo <span class=\"tex\">\\left(\\dfrac{1}{3};+\\infty\\right)</span>",
   "crece en el intervalo <span class=\"tex\">(0;+\\infty)</span>",
   "decrece en el intervalo <span class=\"tex\">\\left(\\dfrac{1}{3};\\dfrac{2}{3}\\right)</span>",
   "decrece en el intervalo <span class=\"tex\">\\left(-\\infty;\\dfrac{2}{3}\\right)</span>"
  ],
  "c": 2,
  "ex": "<span class=\"tex\">f'(x)=\\frac{2e^{2x}(9x^2+2)-e^{2x}\\cdot18x}{(9x^2+2)^2}=\\frac{2e^{2x}(9x^2-9x+2)}{(9x^2+2)^2}=\\frac{2e^{2x}(3x-1)(3x-2)}{(9x^2+2)^2}</span>. Se anula en <span class=\"tex\">x=\\frac13</span> y <span class=\"tex\">x=\\frac23</span>. El factor <span class=\"tex\">2e^{2x}</span> y el denominador son positivos, así que el signo es el de <span class=\"tex\">(3x-1)(3x-2)</span>: positivo si <span class=\"tex\">x&lt;\\frac13</span>, negativo en <span class=\"tex\">\\left(\\frac13;\\frac23\\right)</span> y positivo si <span class=\"tex\">x&gt;\\frac23</span>. La correcta es la (C): decrece en <span class=\"tex\">\\left(\\frac13;\\frac23\\right)</span>.<br>\n(A) crece en <span class=\"tex\">\\left(\\frac13;+\\infty\\right)</span>: entre <span class=\"tex\">\\frac13</span> y <span class=\"tex\">\\frac23</span> decrece.<br>\n(B) crece en <span class=\"tex\">(0;+\\infty)</span>: entre <span class=\"tex\">\\frac13</span> y <span class=\"tex\">\\frac23</span> decrece.<br>\n(D) decrece en <span class=\"tex\">\\left(-\\infty;\\frac23\\right)</span>: hasta <span class=\"tex\">\\frac13</span> crece."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 12/11/2024 · tema 7 · ej. 6b</span>Sea <span class=\"tex\">f(x)=\\dfrac{e^{2x}}{9x^2+2}</span>. Sobre los extremos: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "en <span class=\"tex\">x=\\dfrac{2}{3}</span> se realiza un mínimo",
   "en <span class=\"tex\">x=0</span> se realiza un mínimo",
   "en <span class=\"tex\">x=\\dfrac{1}{3}</span> se realiza un mínimo",
   "en <span class=\"tex\">x=1</span> se realiza un mínimo"
  ],
  "c": 0,
  "ex": "El signo de <span class=\"tex\">f'</span> es <span class=\"tex\">+,-,+</span> en <span class=\"tex\">\\left(-\\infty;\\frac13\\right)</span>, <span class=\"tex\">\\left(\\frac13;\\frac23\\right)</span>, <span class=\"tex\">\\left(\\frac23;+\\infty\\right)</span>. En <span class=\"tex\">x=\\frac23</span> pasa de <span class=\"tex\">-</span> a <span class=\"tex\">+</span>: <b>mínimo relativo</b>. La correcta es la (A).<br>\n(B) <span class=\"tex\">x=0</span>: <span class=\"tex\">f'(0)=\\frac{2\\cdot2}{4}=1\\neq0</span>, no es crítico.<br>\n(C) <span class=\"tex\">x=\\frac13</span>: pasa de <span class=\"tex\">+</span> a <span class=\"tex\">-</span>, es un máximo, no un mínimo.<br>\n(D) <span class=\"tex\">x=1</span>: <span class=\"tex\">f'(1)=\\frac{2e^2\\cdot2}{121}&gt;0</span>, no es crítico."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 12/11/2024 · tema 7 · ej. 6c</span>Sea <span class=\"tex\">f(x)=\\dfrac{e^{2x}}{9x^2+2}</span>. La imagen de la función es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">\\left(0;\\dfrac{1}{3}\\right]</span>",
   "<span class=\"tex\">\\left(0;f\\!\\left(\\dfrac{1}{3}\\right)\\right]</span>",
   "<span class=\"tex\">\\left(f\\!\\left(\\dfrac{1}{3}\\right);f\\!\\left(\\dfrac{2}{3}\\right)\\right)</span>",
   "<span class=\"tex\">(0;+\\infty)</span>"
  ],
  "c": 3,
  "ex": "<span class=\"tex\">f(x)=\\frac{e^{2x}}{9x^2+2}&gt;0</span> para todo <span class=\"tex\">x</span>. Cuando <span class=\"tex\">x\\to-\\infty</span>, <span class=\"tex\">e^{2x}\\to0</span> y <span class=\"tex\">f\\to0</span> (sin llegar a tocar el <span class=\"tex\">0</span>). Cuando <span class=\"tex\">x\\to+\\infty</span> la exponencial le gana al polinomio y <span class=\"tex\">f\\to+\\infty</span>. Como <span class=\"tex\">f</span> es continua y positiva, toma todos los valores desde un poco más que <span class=\"tex\">0</span> hasta <span class=\"tex\">+\\infty</span>: <span class=\"tex\">\\operatorname{Im}f=(0;+\\infty)</span>. La correcta es la (D).<br>\nEl mínimo relativo en <span class=\"tex\">x=\\frac23</span> no es mínimo de la imagen, porque <span class=\"tex\">f</span> baja más cerca de <span class=\"tex\">0</span> en <span class=\"tex\">-\\infty</span>.<br>\n(A) <span class=\"tex\">\\left(0;\\frac13\\right]</span> usa el <span class=\"tex\">x</span> del máximo como si fuera un valor de <span class=\"tex\">f</span>.<br>\n(B) <span class=\"tex\">\\left(0;f\\left(\\frac13\\right)\\right]</span> pone al máximo relativo como tope, pero <span class=\"tex\">f\\to+\\infty</span> más adelante.<br>\n(C) <span class=\"tex\">\\left(f\\left(\\frac13\\right);f\\left(\\frac23\\right)\\right)</span> es un intervalo diminuto entre el máximo y el mínimo relativos, que ni siquiera está en orden."
 }
]);

registerReveals('analisis-parcial', '11', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 5 · ej. 5d</span>Sea la función <span class=\"tex\">f(x)=\\sqrt{x}\\,e^{-36x^2+2}</span>. La imagen de <span class=\"tex\">f</span> es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">\\left[0;\\,f\\!\\left(\\frac{1}{12}\\right)\\right]</span>",
  "sol": "Datos de los ítems anteriores: <span class=\"tex\">\\operatorname{Dom}f=[0;+\\infty)</span>, <span class=\"tex\">f</span> crece en <span class=\"tex\">\\left(0;\\frac1{12}\\right)</span> y decrece en <span class=\"tex\">\\left(\\frac1{12};+\\infty\\right)</span>, así que en <span class=\"tex\">x=\\frac1{12}</span> hay un máximo absoluto.<br>\nValores: <span class=\"tex\">f(0)=\\sqrt0\\,e^{2}=0</span> y <span class=\"tex\">f\\geq0</span> siempre (raíz por exponencial, las dos positivas o cero). En el infinito, <span class=\"tex\">f\\to0</span> (la exponencial le gana a la raíz).<br>\nEl máximo vale <span class=\"tex\">f\\left(\\frac1{12}\\right)=\\sqrt{\\tfrac1{12}}\\,e^{-36/144+2}=\\frac{e^{7/4}}{2\\sqrt3}\\approx1{,}66</span>.<br>\nLa función arranca en <span class=\"tex\">0</span> (se alcanza, <span class=\"tex\">x=0</span> está en el dominio), sube hasta el máximo y vuelve a acercarse a <span class=\"tex\">0</span>. Por continuidad toma todos los valores entre <span class=\"tex\">0</span> y el máximo:\n<div class=\"tex\">\\operatorname{Im}(f)=\\left[0;\\,f\\left(\\tfrac1{12}\\right)\\right].</div>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 2 · ej. 5d</span>Dada <span class=\"tex\">f(x)=(x^2-24)e^{x+7}</span>. La imagen de <span class=\"tex\">f</span> es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">[f(4);+\\infty)</span>",
  "sol": "Datos de los ítems anteriores: <span class=\"tex\">f'(x)=e^{x+7}(x+6)(x-4)</span>. Crece en <span class=\"tex\">(-\\infty;-6)</span>, decrece en <span class=\"tex\">(-6;4)</span> y crece en <span class=\"tex\">(4;+\\infty)</span>. Hay un máximo relativo en <span class=\"tex\">x=-6</span> y un mínimo relativo en <span class=\"tex\">x=4</span>.<br>\nValores: <span class=\"tex\">f(-6)=(36-24)e^{1}=12e</span> y <span class=\"tex\">f(4)=(16-24)e^{11}=-8e^{11}</span> (un número muy negativo).<br>\nLímites: <span class=\"tex\">\\lim_{x\\to-\\infty}f(x)=0</span> (por valores positivos) y <span class=\"tex\">\\lim_{x\\to+\\infty}f(x)=+\\infty</span>.<br>\nRecorrido: desde <span class=\"tex\">0</span> en <span class=\"tex\">-\\infty</span> sube hasta <span class=\"tex\">12e</span>, baja hasta <span class=\"tex\">-8e^{11}</span> y vuelve a subir sin tope. El valor más chico que toma es <span class=\"tex\">f(4)</span> (mínimo absoluto, porque en el resto <span class=\"tex\">f</span> es mayor), y como en <span class=\"tex\">(4;+\\infty)</span> pasa de <span class=\"tex\">f(4)</span> a <span class=\"tex\">+\\infty</span> toma todos los valores intermedios:\n<div class=\"tex\">\\operatorname{Im}(f)=[f(4);+\\infty).</div>"
 }
]);

registerExercises('analisis-parcial', '11', [
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 14/06/2024 · tema 7 · ej. 2b</span>Sea la función <span class=\"tex\">f:D\\longrightarrow\\mathbb{R}</span>, dada por <span class=\"tex\">f(x)=-e^{-2(x-3)^2}+2</span> entonces: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">f</span> crece en <span class=\"tex\">(-\\infty;2)</span>",
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">(-\\infty;3)</span>",
   "<span class=\"tex\">f</span> crece en <span class=\"tex\">(-3;+\\infty)</span>",
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">(-\\infty;3)</span> y en <span class=\"tex\">(1;+\\infty)</span>"
  ],
  "c": 1,
  "ex": "Derivada (cadena en la exponencial): <span class=\"tex\">f'(x)=-e^{-2(x-3)^2}\\cdot\\big(-4(x-3)\\big)=4(x-3)\\,e^{-2(x-3)^2}</span>. Como <span class=\"tex\">e^{\\cdots}&gt;0</span>, el signo es el de <span class=\"tex\">x-3</span>: negativo para <span class=\"tex\">x&lt;3</span> y positivo para <span class=\"tex\">x&gt;3</span>. <span class=\"tex\">f</span> decrece en <span class=\"tex\">(-\\infty;3)</span> y crece en <span class=\"tex\">(3;+\\infty)</span>. La correcta es la (B).<br>\n(A) crece en <span class=\"tex\">(-\\infty;2)</span>: para <span class=\"tex\">x&lt;3</span> la derivada es negativa, <span class=\"tex\">f</span> decrece.<br>\n(C) crece en <span class=\"tex\">(-3;+\\infty)</span>: entre <span class=\"tex\">-3</span> y <span class=\"tex\">3</span> decrece.<br>\n(D) decrece en <span class=\"tex\">(-\\infty;3)</span> y en <span class=\"tex\">(1;+\\infty)</span>: la segunda parte es falsa, para <span class=\"tex\">x&gt;3</span> crece (y además los dos intervalos se pisan)."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 14/06/2024 · tema 7 · ej. 2c</span>Sea la función <span class=\"tex\">f:D\\longrightarrow\\mathbb{R}</span>, dada por <span class=\"tex\">f(x)=-e^{-2(x-3)^2}+2</span> entonces: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "en <span class=\"tex\">x=3</span> hay un mínimo",
   "en <span class=\"tex\">x=0</span> hay un mínimo",
   "en <span class=\"tex\">x=3</span> hay un máximo",
   "en <span class=\"tex\">x=2</span> hay un mínimo"
  ],
  "c": 0,
  "ex": "El único punto crítico es <span class=\"tex\">x=3</span>, y <span class=\"tex\">f'</span> pasa de negativa a positiva: <b>mínimo</b> en <span class=\"tex\">x=3</span>, con <span class=\"tex\">f(3)=-1+2=1</span>. La correcta es la (A).<br>\n(B) <span class=\"tex\">x=0</span>: <span class=\"tex\">f'(0)=4(-3)e^{-18}\\neq0</span>, no es crítico.<br>\n(C) máximo en <span class=\"tex\">x=3</span>: el cambio de signo es de <span class=\"tex\">-</span> a <span class=\"tex\">+</span>, es un mínimo.<br>\n(D) <span class=\"tex\">x=2</span>: <span class=\"tex\">f'(2)=-4e^{-2}\\neq0</span>, tampoco es crítico."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · recuperatorio del 1er parcial del 14/06/2024 · tema 7 · ej. 2d</span>Sea la función <span class=\"tex\">f:D\\longrightarrow\\mathbb{R}</span>, dada por <span class=\"tex\">f(x)=-e^{-2(x-3)^2}+2</span> entonces: La imagen de <span class=\"tex\">f</span> es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">(2;3)</span>",
   "<span class=\"tex\">[f(1);f(3)]</span>",
   "<span class=\"tex\">(f(3);+\\infty)</span>",
   "<span class=\"tex\">[1;2)</span>"
  ],
  "c": 3,
  "ex": "El mínimo es <span class=\"tex\">f(3)=-e^{0}+2=1</span>. Como <span class=\"tex\">e^{-2(x-3)^2}&gt;0</span>, siempre se resta algo positivo a <span class=\"tex\">2</span>, entonces <span class=\"tex\">f&lt;2</span>; y cuando <span class=\"tex\">x\\to\\pm\\infty</span>, <span class=\"tex\">f\\to2</span> sin llegar. Por continuidad, <span class=\"tex\">f</span> toma todos los valores desde <span class=\"tex\">1</span> (que sí se alcanza) hasta <span class=\"tex\">2</span> (que no): <span class=\"tex\">\\operatorname{Im}f=[1;2)</span>. La correcta es la (D).<br>\n(A) <span class=\"tex\">(2;3)</span> no tiene relación con los valores de <span class=\"tex\">f</span>; el <span class=\"tex\">3</span> es el <span class=\"tex\">x</span> del mínimo.<br>\n(B) <span class=\"tex\">[f(1);f(3)]</span> está al revés: <span class=\"tex\">f(1)=2-e^{-8}</span> es casi <span class=\"tex\">2</span> y <span class=\"tex\">f(3)=1</span>, no es un intervalo bien ordenado.<br>\n(C) <span class=\"tex\">(f(3);+\\infty)</span> ignora que <span class=\"tex\">f</span> está acotada por arriba, con tope <span class=\"tex\">2</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 5 · ej. 5b</span>Sea la función <span class=\"tex\">f(x)=\\sqrt{x}\\,e^{-36x^2+2}</span>. Intervalos de crecimiento y decrecimiento: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">f</span> crece en <span class=\"tex\">(0;1)</span>",
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">\\left(\\frac{1}{12};+\\infty\\right)</span>",
   "<span class=\"tex\">f</span> crece en <span class=\"tex\">\\left(\\frac{1}{12};+\\infty\\right)</span>",
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">\\left(0;\\frac{1}{12}\\right)</span>"
  ],
  "c": 1,
  "ex": "<span class=\"tex\">\\operatorname{Dom}f=[0;+\\infty)</span>. Derivando el producto <span class=\"tex\">\\sqrt{x}\\cdot e^{-36x^2+2}</span>:\n<div class=\"tex\">f'(x)=\\frac{e^{-36x^2+2}}{2\\sqrt{x}}+\\sqrt{x}\\,(-72x)\\,e^{-36x^2+2}=e^{-36x^2+2}\\,\\frac{1-144x^2}{2\\sqrt{x}}.</div>\nSe anula en <span class=\"tex\">x=\\frac1{12}</span> (el otro valor, <span class=\"tex\">-\\frac1{12}</span>, no está en el dominio). Para <span class=\"tex\">x\\in\\left(0;\\frac1{12}\\right)</span> es positiva y para <span class=\"tex\">x&gt;\\frac1{12}</span> es negativa. <span class=\"tex\">f</span> decrece en <span class=\"tex\">\\left(\\frac1{12};+\\infty\\right)</span>. La correcta es la (B).<br>\n(A) crece en <span class=\"tex\">(0;1)</span>: sólo crece hasta <span class=\"tex\">\\frac1{12}</span>; entre <span class=\"tex\">\\frac1{12}</span> y <span class=\"tex\">1</span> decrece.<br>\n(C) crece en <span class=\"tex\">\\left(\\frac1{12};+\\infty\\right)</span>: es justo al revés.<br>\n(D) decrece en <span class=\"tex\">\\left(0;\\frac1{12}\\right)</span>: ahí crece."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 5 · ej. 5c</span>Sea la función <span class=\"tex\">f(x)=\\sqrt{x}\\,e^{-36x^2+2}</span>. Extremos: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "en <span class=\"tex\">x=-\\frac{1}{12}</span> hay un mínimo absoluto de <span class=\"tex\">f</span>",
   "en <span class=\"tex\">x=0</span> hay un máximo relativo de <span class=\"tex\">f</span>",
   "en <span class=\"tex\">x=12</span> hay un mínimo relativo de <span class=\"tex\">f</span>",
   "en <span class=\"tex\">x=\\frac{1}{12}</span> hay un máximo absoluto de <span class=\"tex\">f</span>"
  ],
  "c": 3,
  "ex": "<span class=\"tex\">f'</span> pasa de positiva a negativa en <span class=\"tex\">x=\\frac1{12}</span>: máximo relativo. Además <span class=\"tex\">f(0)=0</span>, <span class=\"tex\">f\\geq0</span> y <span class=\"tex\">f\\to0</span> en el infinito, así que ese máximo es el mayor valor de todos: <b>máximo absoluto</b> en <span class=\"tex\">x=\\frac1{12}</span>. La correcta es la (D).<br>\n(A) <span class=\"tex\">x=-\\frac1{12}</span> no pertenece al dominio <span class=\"tex\">[0;+\\infty)</span>.<br>\n(B) máximo relativo en <span class=\"tex\">x=0</span>: <span class=\"tex\">f(0)=0</span> es el valor más chico de la función (<span class=\"tex\">f\\geq0</span>) y en <span class=\"tex\">0</span> la función sube, es un mínimo en el borde.<br>\n(C) mínimo relativo en <span class=\"tex\">x=12</span>: ahí <span class=\"tex\">f'&lt;0</span>, no es crítico."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 2 · ej. 5b</span>Dada <span class=\"tex\">f(x)=(x^2-24)e^{x+7}</span>. Intervalos de crecimiento y decrecimiento: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">f</span> crece en <span class=\"tex\">(-\\infty;-6)</span>",
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">(-\\infty;4)</span>",
   "<span class=\"tex\">f</span> crece en <span class=\"tex\">(-6;4)</span>",
   "<span class=\"tex\">f</span> decrece en <span class=\"tex\">(0;+\\infty)</span>"
  ],
  "c": 0,
  "ex": "<span class=\"tex\">f'(x)=2x\\,e^{x+7}+(x^2-24)e^{x+7}=e^{x+7}(x^2+2x-24)=e^{x+7}(x+6)(x-4)</span>. Se anula en <span class=\"tex\">x=-6</span> y <span class=\"tex\">x=4</span>. El signo es el de <span class=\"tex\">(x+6)(x-4)</span>: positivo si <span class=\"tex\">x&lt;-6</span>, negativo en <span class=\"tex\">(-6;4)</span> y positivo si <span class=\"tex\">x&gt;4</span>. <span class=\"tex\">f</span> crece en <span class=\"tex\">(-\\infty;-6)</span>. La correcta es la (A).<br>\n(B) decrece en <span class=\"tex\">(-\\infty;4)</span>: hasta <span class=\"tex\">-6</span> crece.<br>\n(C) crece en <span class=\"tex\">(-6;4)</span>: ahí decrece.<br>\n(D) decrece en <span class=\"tex\">(0;+\\infty)</span>: para <span class=\"tex\">x&gt;4</span> crece."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 2 · ej. 5c</span>Dada <span class=\"tex\">f(x)=(x^2-24)e^{x+7}</span>. Extremos: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "en <span class=\"tex\">x=-6</span> hay un máximo relativo de <span class=\"tex\">f</span>",
   "en <span class=\"tex\">x=4</span> hay un máximo relativo de <span class=\"tex\">f</span>",
   "en <span class=\"tex\">x=0</span> hay un mínimo relativo de <span class=\"tex\">f</span>",
   "en <span class=\"tex\">x=-4</span> hay un mínimo relativo de <span class=\"tex\">f</span>"
  ],
  "c": 0,
  "ex": "Con el signo <span class=\"tex\">+,-,+</span> de <span class=\"tex\">f'</span>, en <span class=\"tex\">x=-6</span> pasa de <span class=\"tex\">+</span> a <span class=\"tex\">-</span>: <b>máximo relativo</b> (y en <span class=\"tex\">x=4</span> un mínimo relativo). La correcta es la (A).<br>\n(B) máximo en <span class=\"tex\">x=4</span>: en <span class=\"tex\">x=4</span> el cambio es de <span class=\"tex\">-</span> a <span class=\"tex\">+</span>, es un mínimo.<br>\n(C) mínimo en <span class=\"tex\">x=0</span>: <span class=\"tex\">f'(0)=-24e^{7}\\neq0</span>, no es crítico.<br>\n(D) mínimo en <span class=\"tex\">x=-4</span>: <span class=\"tex\">f'(-4)=e^{3}(2)(-8)\\neq0</span>, no es crítico."
 }
]);

registerReveals('analisis-parcial', '12', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 5 · ej. 4a</span>Dada <span class=\"tex\">f(x)=15x+\\dfrac{80}{x^3}</span>. Determinar dónde se alcanzan el máximo y mínimo absolutos en el intervalo <span class=\"tex\">[1;3]</span>. Máximo absoluto en <span class=\"tex\">x=</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x=1</span>",
  "sol": "Derivo <span class=\"tex\">f(x)=15x+80x^{-3}</span>: <span class=\"tex\">f'(x)=15-240x^{-4}=15-\\frac{240}{x^4}</span>.<br>\nPuntos críticos: <span class=\"tex\">15-\\frac{240}{x^4}=0\\Rightarrow x^4=16\\Rightarrow x=2</span> o <span class=\"tex\">x=-2</span>. El intervalo es <span class=\"tex\">[1;3]</span>, así que <span class=\"tex\">x=-2</span> se descarta.<br>\nCandidatos: <span class=\"tex\">x=1</span>, <span class=\"tex\">x=2</span> y <span class=\"tex\">x=3</span>.\n<div class=\"tex\">f(1)=15+80=95,\\qquad f(2)=30+\\frac{80}{8}=40,\\qquad f(3)=45+\\frac{80}{27}\\approx47{,}96.</div>\nEl valor más grande es <span class=\"tex\">95</span>: el máximo absoluto se alcanza en <span class=\"tex\">x=1</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 23/09/2024 · tema 5 · ej. 4b</span>Dada <span class=\"tex\">f(x)=15x+\\dfrac{80}{x^3}</span>. Determinar dónde se alcanzan el máximo y mínimo absolutos en el intervalo <span class=\"tex\">[1;3]</span>. Mínimo absoluto en <span class=\"tex\">x=</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x=2</span>",
  "sol": "Con los mismos candidatos del inciso anterior: <span class=\"tex\">f(1)=95</span>, <span class=\"tex\">f(2)=40</span> y <span class=\"tex\">f(3)\\approx47{,}96</span>.<br>\nEl valor más chico es <span class=\"tex\">40</span>: el mínimo absoluto se alcanza en <span class=\"tex\">x=2</span> (el punto crítico).<br>\nSe confirma con la derivada: en <span class=\"tex\">[1;2)</span> vale <span class=\"tex\">f'&lt;0</span> (<span class=\"tex\">f</span> decrece) y en <span class=\"tex\">(2;3]</span> vale <span class=\"tex\">f'&gt;0</span> (<span class=\"tex\">f</span> crece)."
 }
]);

registerReveals('analisis-parcial', '13', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 6 · ej. 2</span>Sean <span class=\"tex\">f(x)=\\ln(x)</span> y <span class=\"tex\">g(x)=\\dfrac{2x+4}{x+10}</span>. Hallar los ceros de la función <span class=\"tex\">(g\\circ f)(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x=e^{-2}=\\dfrac{1}{e^2}</span>",
  "sol": "La composición es <span class=\"tex\">(g\\circ f)(x)=g(f(x))=g(\\ln x)=\\frac{2\\ln x+4}{\\ln x+10}</span>.<br>\nDominio: <span class=\"tex\">x&gt;0</span> (por el logaritmo) y <span class=\"tex\">\\ln x\\neq-10</span> (denominador).<br>\nCeros: una fracción vale <span class=\"tex\">0</span> cuando el numerador vale <span class=\"tex\">0</span> y el denominador no:\n<div class=\"tex\">2\\ln x+4=0\\Rightarrow\\ln x=-2\\Rightarrow x=e^{-2}=\\frac{1}{e^2}.</div>\nChequeo: <span class=\"tex\">x=e^{-2}&gt;0</span> y <span class=\"tex\">\\ln x=-2\\neq-10</span>, así que está en el dominio.<br>\nEl cero es <span class=\"tex\">x=e^{-2}</span>. (En el tema 5 el enunciado es el mismo.)"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 4 · ej. 2</span>Sean <span class=\"tex\">f(x)=\\ln(x-4)</span> y <span class=\"tex\">g(x)=x^2-21</span>. Calcular <span class=\"tex\">\\lim_{x\\to-5^-}(f\\circ g)(x)=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">-\\infty</span>",
  "sol": "Armo la composición: <span class=\"tex\">(f\\circ g)(x)=f(g(x))=\\ln\\big(g(x)-4\\big)=\\ln(x^2-21-4)=\\ln(x^2-25)</span>.<br>\nCuando <span class=\"tex\">x\\to-5^-</span> (<span class=\"tex\">x</span> menor que <span class=\"tex\">-5</span>, por ejemplo <span class=\"tex\">-5{,}01</span>), <span class=\"tex\">x^2</span> es un poco mayor que <span class=\"tex\">25</span>, así que <span class=\"tex\">x^2-25\\to0^+</span>.<br>\nEntonces <span class=\"tex\">\\ln(x^2-25)\\to\\ln(0^+)=-\\infty</span>.<br>\n<div class=\"tex\">\\lim_{x\\to-5^-}(f\\circ g)(x)=-\\infty.</div>\n(Para <span class=\"tex\">x&lt;-5</span> la composición está definida porque <span class=\"tex\">x^2-25&gt;0</span>. El tema 3 es idéntico.)"
 }
]);

registerExercises('analisis-parcial', '13', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 2 · ej. 2</span>Dadas las funciones <span class=\"tex\">f(x)=-x^3+7x^2-10x</span> y <span class=\"tex\">g(x)=\\ln(x)</span>. Indicar el dominio de la función <span class=\"tex\">(g\\circ f)(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">(0,2)\\cup(5,+\\infty)</span>",
   "<span class=\"tex\">(-\\infty,2)\\cup(5,+\\infty)</span>",
   "<span class=\"tex\">(-\\infty,0)\\cup(2,5)</span>",
   "<span class=\"tex\">\\mathbb{R}-\\{0,2,5\\}</span>"
  ],
  "c": 2,
  "ex": "La composición es <span class=\"tex\">\\ln(-x^3+7x^2-10x)</span> y el logaritmo pide que su argumento sea positivo: <span class=\"tex\">-x^3+7x^2-10x&gt;0</span>. Factorizo: <span class=\"tex\">-x(x^2-7x+10)=-x(x-2)(x-5)&gt;0</span>, o sea <span class=\"tex\">x(x-2)(x-5)&lt;0</span>. Las raíces son <span class=\"tex\">0</span>, <span class=\"tex\">2</span> y <span class=\"tex\">5</span>. El producto <span class=\"tex\">x(x-2)(x-5)</span> es negativo en <span class=\"tex\">(-\\infty;0)</span> y en <span class=\"tex\">(2;5)</span> y positivo en <span class=\"tex\">(0;2)</span> y en <span class=\"tex\">(5;+\\infty)</span>. Dominio: <span class=\"tex\">(-\\infty,0)\\cup(2,5)</span>. La correcta es la (C).<br>\n(A) <span class=\"tex\">(0,2)\\cup(5,+\\infty)</span> es la región donde <span class=\"tex\">x(x-2)(x-5)&gt;0</span>, es decir donde el argumento del logaritmo es <b>negativo</b>: se perdió el signo menos del <span class=\"tex\">-x^3</span>.<br>\n(B) <span class=\"tex\">(-\\infty,2)\\cup(5,+\\infty)</span> no sale de ningún estudio de signos: mezcla las regiones.<br>\n(D) <span class=\"tex\">\\mathbb{R}-\\{0,2,5\\}</span> sólo saca los ceros del argumento, pero el logaritmo también exige que sea positivo, no negativo."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 7 · ej. 2</span>Sean <span class=\"tex\">f(x)=\\sqrt{4-x}</span> y <span class=\"tex\">g(x)=\\sqrt{x-1}</span>. Determinar el dominio de la función: <span class=\"tex\">(f\\circ g)(x)</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "opts": [
   "<span class=\"tex\">[1,17]</span>",
   "<span class=\"tex\">[1,5]</span>",
   "<span class=\"tex\">[1,+\\infty)</span>",
   "<span class=\"tex\">(1,17)</span>"
  ],
  "c": 0,
  "ex": "<span class=\"tex\">(f\\circ g)(x)=\\sqrt{4-\\sqrt{x-1}}</span>. Hay dos condiciones: la raíz de adentro pide <span class=\"tex\">x-1\\geq0</span>, o sea <span class=\"tex\">x\\geq1</span>; la de afuera pide <span class=\"tex\">4-\\sqrt{x-1}\\geq0</span>, o sea <span class=\"tex\">\\sqrt{x-1}\\leq4</span>, y elevando al cuadrado (<span class=\"tex\">\\sqrt{x-1}\\ge0</span>, así que se puede) <span class=\"tex\">x-1\\leq16</span>, o sea <span class=\"tex\">x\\leq17</span>. Dominio: <span class=\"tex\">[1,17]</span>, con los dos extremos incluidos. La correcta es la (A).<br>\n(B) <span class=\"tex\">[1,5]</span>: sale de pedir <span class=\"tex\">4-(x-1)\\geq0</span>, o sea de olvidar la raíz interior.<br>\n(C) <span class=\"tex\">[1,+\\infty)</span>: sólo usa la condición de la raíz de adentro y se olvida de la de afuera.<br>\n(D) <span class=\"tex\">(1,17)</span>: saca los extremos sin motivo. En <span class=\"tex\">x=1</span> da <span class=\"tex\">\\sqrt{4-0}=2</span> y en <span class=\"tex\">x=17</span> da <span class=\"tex\">\\sqrt{4-4}=0</span>, ambos válidos.<br>\n(En el tema 8 las mismas opciones están en otro orden.)"
 }
]);

registerReveals('analisis-parcial', '14', [
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 1 · ej. 1</span>Hallar <span class=\"tex\">k\\in\\mathbb{R}</span> tal que: <span class=\"tex\">\\lim_{x\\to+\\infty}\\left(\\sqrt{x^2+kx}-x\\right)=3</span>. <span class=\"tex\">k=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">k=6</span>",
  "sol": "Reemplazo: <span class=\"tex\">\\sqrt{x^2+kx}-x</span> es <span class=\"tex\">\\infty-\\infty</span>. Multiplico y divido por el conjugado:\n<div class=\"tex\">\\sqrt{x^2+kx}-x=\\frac{(x^2+kx)-x^2}{\\sqrt{x^2+kx}+x}=\\frac{kx}{\\sqrt{x^2+kx}+x}.</div>\nDivido arriba y abajo por <span class=\"tex\">x&gt;0</span>: <span class=\"tex\">\\frac{k}{\\sqrt{1+\\frac kx}+1}\\to\\frac{k}{1+1}=\\frac k2</span>.<br>\nPide que el límite valga <span class=\"tex\">3</span>: <span class=\"tex\">\\frac k2=3\\Rightarrow k=6</span>.<br>\nVerificación: con <span class=\"tex\">k=6</span>, <span class=\"tex\">\\frac{6x}{\\sqrt{x^2+6x}+x}\\to\\frac62=3</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 1 · ej. 2</span>Dadas las funciones <span class=\"tex\">f(x)=-x^3+7x^2-10x</span> y <span class=\"tex\">g(x)=\\ln(x)</span>. Indicar el dominio de la función <span class=\"tex\">(g\\circ f)(x)</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span><ul><li><span class=\"tex\">(0,2)\\cup(5,+\\infty)</span></li><li><span class=\"tex\">(-\\infty,0)\\cup(2,5)</span></li><li><span class=\"tex\">\\mathbb{R}-\\{0,2,5\\}</span></li><li><span class=\"tex\">(-\\infty,2)\\cup(5,+\\infty)</span></li></ul>",
  "ans": "<span class=\"tex\">(-\\infty,0)\\cup(2,5)</span>",
  "sol": "<span class=\"tex\">(g\\circ f)(x)=\\ln(f(x))=\\ln(-x^3+7x^2-10x)</span>. El logaritmo exige argumento positivo: <span class=\"tex\">-x^3+7x^2-10x&gt;0</span>.<br>\nFactorizo: <span class=\"tex\">-x^3+7x^2-10x=-x(x^2-7x+10)=-x(x-2)(x-5)</span>. Entonces hay que resolver <span class=\"tex\">x(x-2)(x-5)&lt;0</span>.<br>\nLas raíces son <span class=\"tex\">0</span>, <span class=\"tex\">2</span> y <span class=\"tex\">5</span>. Pruebo un valor en cada intervalo: en <span class=\"tex\">x=-1</span> el producto es <span class=\"tex\">(-1)(-3)(-6)=-18&lt;0</span> (sirve); en <span class=\"tex\">x=1</span> es <span class=\"tex\">1\\cdot(-1)(-4)=4&gt;0</span> (no); en <span class=\"tex\">x=3</span> es <span class=\"tex\">3\\cdot1\\cdot(-2)=-6&lt;0</span> (sirve); en <span class=\"tex\">x=6</span> es <span class=\"tex\">6\\cdot4\\cdot1=24&gt;0</span> (no).<br>\nDominio: <span class=\"tex\">(-\\infty,0)\\cup(2,5)</span>. La correcta es la (B).<br>\n(A) <span class=\"tex\">(0,2)\\cup(5,+\\infty)</span> es la región donde <span class=\"tex\">-x^3+7x^2-10x&lt;0</span>: se perdió el signo menos.<br>\n(C) <span class=\"tex\">\\mathbb{R}-\\{0,2,5\\}</span> sólo excluye los ceros, y hay tramos con argumento negativo.<br>\n(D) <span class=\"tex\">(-\\infty,2)\\cup(5,+\\infty)</span> mezcla tramos: por ejemplo <span class=\"tex\">x=1</span> está ahí y da argumento <span class=\"tex\">-1+7-10=-4&lt;0</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 1 · ej. 3a</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{4x-2\\ln(x)-4}{x-1} &amp; \\text{si } x\\neq 1\\\\ 2k+1 &amp; \\text{si } x=1\\end{cases}</span>. Hallar el valor de <span class=\"tex\">k\\in\\mathbb{R}</span> para que la función resulte continua en <span class=\"tex\">x=1</span>. <span class=\"tex\">k=\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">k=\\frac{1}{2}</span>",
  "sol": "Valor: <span class=\"tex\">f(1)=2k+1</span>.<br>\nLímite con <span class=\"tex\">x\\neq1</span>: <span class=\"tex\">\\frac{4x-2\\ln x-4}{x-1}</span> da <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{4-\\frac2x}{1}\\to4-2=2</span>.<br>\nContinua en <span class=\"tex\">x=1</span>: <span class=\"tex\">2k+1=2\\Rightarrow k=\\frac12</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 1 · ej. 3b</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{4x-2\\ln(x)-4}{x-1} &amp; \\text{si } x\\neq 1\\\\ 2k+1 &amp; \\text{si } x=1\\end{cases}</span>. Calcular <span class=\"tex\">f'(1)</span>: <span class=\"tex\">\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f'(1)=1</span>",
  "sol": "Uso <span class=\"tex\">k=\\frac12</span>, con lo que <span class=\"tex\">f(1)=2</span> y la función es continua en <span class=\"tex\">1</span> (hace falta para que sea derivable).\n<div class=\"tex\">f'(1)=\\lim_{x\\to1}\\frac{\\frac{4x-2\\ln x-4}{x-1}-2}{x-1}=\\lim_{x\\to1}\\frac{4x-2\\ln x-4-2(x-1)}{(x-1)^2}=\\lim_{x\\to1}\\frac{2x-2\\ln x-2}{(x-1)^2}.</div>\nEs <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{2-\\frac2x}{2(x-1)}</span>, que otra vez es <span class=\"tex\">\\frac00</span>. Simplifico: <span class=\"tex\">2-\\frac2x=\\frac{2(x-1)}{x}</span>, y queda <span class=\"tex\">\\frac{2(x-1)/x}{2(x-1)}=\\frac1x\\to1</span>.<br>\n<span class=\"tex\">f'(1)=1</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 1 · ej. 3c</span>Sea <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{4x-2\\ln(x)-4}{x-1} &amp; \\text{si } x\\neq 1\\\\ 2k+1 &amp; \\text{si } x=1\\end{cases}</span>. Hallar la pendiente de la recta tangente al gráfico de <span class=\"tex\">f</span> en <span class=\"tex\">x=2</span>: <span class=\"tex\">\\ldots</span> <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">f'(2)=-1+2\\ln(2)</span>",
  "sol": "En <span class=\"tex\">x=2</span> vale la fórmula <span class=\"tex\">\\frac{4x-2\\ln x-4}{x-1}</span>. Regla del cociente con <span class=\"tex\">u=4x-2\\ln x-4</span> (<span class=\"tex\">u'=4-\\frac2x</span>) y <span class=\"tex\">v=x-1</span> (<span class=\"tex\">v'=1</span>):\n<div class=\"tex\">f'(x)=\\frac{\\left(4-\\frac2x\\right)(x-1)-(4x-2\\ln x-4)}{(x-1)^2}.</div>\nEn <span class=\"tex\">x=2</span>: <span class=\"tex\">\\left(4-1\\right)\\cdot1=3</span> y <span class=\"tex\">4\\cdot2-2\\ln2-4=4-2\\ln2</span>. Entonces\n<div class=\"tex\">f'(2)=\\frac{3-(4-2\\ln2)}{1}=-1+2\\ln2.</div>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 1 · ej. 4a</span>Sea <span class=\"tex\">f</span> una función derivable tal que su recta tangente en <span class=\"tex\">x=1</span> es <span class=\"tex\">y=-x+3</span> y sea <span class=\"tex\">g(x)=[f(x^3)]^2</span>. Hallar la pendiente de la recta tangente a <span class=\"tex\">g(x)</span> en <span class=\"tex\">x=1</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span><ul><li><span class=\"tex\">-1</span></li><li><span class=\"tex\">-6</span></li><li><span class=\"tex\">-12</span></li><li><span class=\"tex\">2</span></li></ul>",
  "ans": "<span class=\"tex\">-12</span>",
  "sol": "De la recta <span class=\"tex\">y=-x+3</span> en <span class=\"tex\">x=1</span>: <span class=\"tex\">f'(1)=-1</span> y <span class=\"tex\">f(1)=-1+3=2</span>.<br>\nDerivada de <span class=\"tex\">g(x)=[f(x^3)]^2</span>: <span class=\"tex\">g'(x)=2f(x^3)\\cdot f'(x^3)\\cdot3x^2</span>. En <span class=\"tex\">x=1</span>: <span class=\"tex\">g'(1)=2\\cdot2\\cdot(-1)\\cdot3=-12</span>. La correcta es la (C).<br>\n(A) <span class=\"tex\">-1</span> es <span class=\"tex\">f'(1)</span> sola, sin la cadena.<br>\n(B) <span class=\"tex\">-6</span> pierde el <span class=\"tex\">2</span> que baja de la potencia: <span class=\"tex\">f(1)\\cdot f'(1)\\cdot3=-6</span>.<br>\n(D) <span class=\"tex\">2</span> es <span class=\"tex\">f(1)</span>, un valor de la función y no una pendiente."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 1 · ej. 4b</span>Sea <span class=\"tex\">f</span> una función derivable tal que su recta tangente en <span class=\"tex\">x=1</span> es <span class=\"tex\">y=-x+3</span> y sea <span class=\"tex\">g(x)=[f(x^3)]^2</span>. Hallar la ecuación de la recta tangente a <span class=\"tex\">g(x)</span> en <span class=\"tex\">x=1</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=-12x+16</span>",
  "sol": "Punto: <span class=\"tex\">g(1)=[f(1)]^2=2^2=4</span>, o sea <span class=\"tex\">(1,4)</span>.<br>\nPendiente: <span class=\"tex\">g'(1)=-12</span> (inciso anterior).<br>\nRecta: <span class=\"tex\">y-4=-12(x-1)\\Rightarrow y=-12x+12+4=-12x+16</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 1 · ej. 5a</span>Sea la función definida por <span class=\"tex\">f(x)=\\dfrac{x^2-4}{x^2+kx+4}</span>. Determinar el conjunto de valores de <span class=\"tex\">k\\in\\mathbb{R}</span> para los cuales la función **no tiene asíntotas verticales**. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span><ul><li><span class=\"tex\">k\\in(-4,4)</span></li><li><span class=\"tex\">k\\in(-\\infty,-4)\\cup(4,+\\infty)</span></li><li><span class=\"tex\">k\\in\\{-4,4\\}</span></li><li><span class=\"tex\">k\\in[-2,2]</span></li></ul>",
  "ans": "<span class=\"tex\">k\\in(-4,4)</span>",
  "sol": "No hay asíntotas verticales cuando el denominador <span class=\"tex\">x^2+kx+4</span> no se anula nunca, o sea no tiene raíces reales: <span class=\"tex\">k^2-16&lt;0\\Rightarrow|k|&lt;4</span>. La correcta es la (A): <span class=\"tex\">k\\in(-4,4)</span>.<br>\nLos casos con raíces reales no sirven: si el discriminante es positivo hay dos raíces y dos asíntotas, y el numerador <span class=\"tex\">(x-2)(x+2)</span> no puede cancelarlas (el producto de las raíces del denominador es <span class=\"tex\">4</span>, no <span class=\"tex\">-4</span>).<br>\n(B) <span class=\"tex\">|k|&gt;4</span> es justo el caso con dos raíces reales, o sea con asíntotas.<br>\n(C) <span class=\"tex\">k=\\pm4</span> da una raíz doble: <span class=\"tex\">x^2+4x+4=(x+2)^2</span> y <span class=\"tex\">\\frac{x-2}{x+2}</span> tiene asíntota en <span class=\"tex\">x=-2</span>.<br>\n(D) <span class=\"tex\">[-2,2]</span> está contenido en la respuesta pero deja afuera valores que también sirven, como <span class=\"tex\">k=3</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 27/04/2026 · tema 1 · ej. 5b</span>Sea la función definida por <span class=\"tex\">f(x)=\\dfrac{x^2-4}{x^2+kx+4}</span>. Dar las ecuaciones de TODAS las asíntotas verticales para el caso <span class=\"tex\">k=5</span>. <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x=-4</span> y <span class=\"tex\">x=-1</span>",
  "sol": "Con <span class=\"tex\">k=5</span>: <span class=\"tex\">f(x)=\\frac{x^2-4}{x^2+5x+4}=\\frac{(x-2)(x+2)}{(x+1)(x+4)}</span>.<br>\nEl denominador se anula en <span class=\"tex\">x=-1</span> y <span class=\"tex\">x=-4</span>. En ninguno se anula el numerador (<span class=\"tex\">(-1)^2-4=-3</span> y <span class=\"tex\">(-4)^2-4=12</span>), así que los límites son infinitos: por ejemplo <span class=\"tex\">\\lim_{x\\to-1^{\\pm}}f(x)=\\mp\\infty</span> y <span class=\"tex\">\\lim_{x\\to-4^{\\pm}}f(x)=\\mp\\infty</span>.<br>\nAsíntotas verticales: <span class=\"tex\">x=-4</span> y <span class=\"tex\">x=-1</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 28/04/2025 · tema 1 · ej. 1a</span><span class=\"tex\">f:[1;e]\\to\\mathbb{R}</span> definida por <span class=\"tex\">f(x)=2x^2-9\\ln(x)</span>. Determinar dónde se alcanzan el máximo y mínimo absolutos. (a) Máximo absoluto en <span class=\"tex\">x=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x=e</span>",
  "sol": "Función <span class=\"tex\">f(x)=2x^2-9\\ln x</span> en <span class=\"tex\">[1;e]</span>. Derivo: <span class=\"tex\">f'(x)=4x-\\frac9x</span>.<br>\nPuntos críticos: <span class=\"tex\">4x-\\frac9x=0\\Rightarrow4x^2=9\\Rightarrow x=\\pm\\frac32</span>. Sólo <span class=\"tex\">x=\\frac32</span> está en <span class=\"tex\">[1;e]</span> (porque <span class=\"tex\">1&lt;1{,}5&lt;e\\approx2{,}72</span>); <span class=\"tex\">x=-\\frac32</span> se descarta.<br>\nCandidatos: <span class=\"tex\">x=1</span>, <span class=\"tex\">x=\\frac32</span> y <span class=\"tex\">x=e</span>.\n<div class=\"tex\">f(1)=2-0=2,\\qquad f\\left(\\tfrac32\\right)=\\tfrac92-9\\ln\\tfrac32\\approx4{,}5-3{,}65=0{,}85,\\qquad f(e)=2e^2-9\\approx5{,}78.</div>\nEl mayor es <span class=\"tex\">f(e)</span>: el máximo absoluto se alcanza en <span class=\"tex\">x=e</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 28/04/2025 · tema 1 · ej. 1b</span><span class=\"tex\">f:[1;e]\\to\\mathbb{R}</span> definida por <span class=\"tex\">f(x)=2x^2-9\\ln(x)</span>. Determinar dónde se alcanzan el máximo y mínimo absolutos. (b) Mínimo absoluto en <span class=\"tex\">x=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">x=\\dfrac{3}{2}</span>",
  "sol": "Con los candidatos del inciso anterior: <span class=\"tex\">f(1)=2</span>, <span class=\"tex\">f\\left(\\frac32\\right)\\approx0{,}85</span> y <span class=\"tex\">f(e)\\approx5{,}78</span>.<br>\nEl menor valor es <span class=\"tex\">f\\left(\\frac32\\right)\\approx0{,}85</span>: el mínimo absoluto se alcanza en <span class=\"tex\">x=\\frac32</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 28/04/2025 · tema 1 · ej. 2</span>Calcular <span class=\"tex\">\\lim_{x\\to+\\infty}\\sqrt{x^2+12x}-\\sqrt{x^2+13}=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(2 puntos)</span>",
  "ans": "<span class=\"tex\">6</span>",
  "sol": "Es <span class=\"tex\">\\infty-\\infty</span> con raíces. Multiplico y divido por el conjugado:\n<div class=\"tex\">\\sqrt{x^2+12x}-\\sqrt{x^2+13}=\\frac{(x^2+12x)-(x^2+13)}{\\sqrt{x^2+12x}+\\sqrt{x^2+13}}=\\frac{12x-13}{\\sqrt{x^2+12x}+\\sqrt{x^2+13}}.</div>\nDivido numerador y denominador por <span class=\"tex\">x&gt;0</span>:\n<div class=\"tex\">\\frac{12-\\frac{13}{x}}{\\sqrt{1+\\frac{12}{x}}+\\sqrt{1+\\frac{13}{x}}}\\xrightarrow[x\\to+\\infty]{}\\frac{12}{1+1}=6.</div>"
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 28/04/2025 · tema 1 · ej. 3a</span>Sea la función <span class=\"tex\">h(x)=3+f(7x+e^x)</span>. Sabiendo que la recta tangente al gráfico de la función <span class=\"tex\">f</span> en <span class=\"tex\">x_0=1</span> es <span class=\"tex\">y=3x+1</span>, hallar: (a) <span class=\"tex\">h'(0)=</span> .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">24</span>",
  "sol": "De la recta <span class=\"tex\">y=3x+1</span> tangente a <span class=\"tex\">f</span> en <span class=\"tex\">x_0=1</span>: <span class=\"tex\">f'(1)=3</span> y <span class=\"tex\">f(1)=3\\cdot1+1=4</span>.<br>\nDerivo <span class=\"tex\">h(x)=3+f(7x+e^x)</span> con la regla de la cadena: <span class=\"tex\">h'(x)=f'(7x+e^x)\\cdot(7+e^x)</span>.<br>\nEn <span class=\"tex\">x=0</span>: <span class=\"tex\">7\\cdot0+e^0=1</span>, entonces <span class=\"tex\">h'(0)=f'(1)\\cdot(7+1)=3\\cdot8=24</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 28/04/2025 · tema 1 · ej. 3b</span>Sea la función <span class=\"tex\">h(x)=3+f(7x+e^x)</span>. Sabiendo que la recta tangente al gráfico de la función <span class=\"tex\">f</span> en <span class=\"tex\">x_0=1</span> es <span class=\"tex\">y=3x+1</span>, hallar: (b) la recta tangente al gráfico de <span class=\"tex\">h</span> en <span class=\"tex\">x_0=0</span>: .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">y=24x+7</span>",
  "sol": "Punto: <span class=\"tex\">h(0)=3+f(7\\cdot0+e^0)=3+f(1)=3+4=7</span>, o sea <span class=\"tex\">(0,7)</span>.<br>\nPendiente: <span class=\"tex\">h'(0)=24</span>.<br>\nRecta: <span class=\"tex\">y-7=24(x-0)\\Rightarrow y=24x+7</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 28/04/2025 · tema 1 · ej. 4</span>Sea la función <span class=\"tex\">f(x)=\\begin{cases}\\dfrac{\\cos(5x)-1}{x^2} &amp; x\\neq 0\\\\ k-\\dfrac{1}{2} &amp; x=0\\end{cases}</span>. El valor de <span class=\"tex\">k\\in\\mathbb{R}</span> para que <span class=\"tex\">f</span> resulte continua es: .......... <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span>",
  "ans": "<span class=\"tex\">-12</span>",
  "sol": "Valor: <span class=\"tex\">f(0)=k-\\frac12</span>.<br>\nLímite con <span class=\"tex\">x\\neq0</span>: <span class=\"tex\">\\frac{\\cos(5x)-1}{x^2}</span> da <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{-5\\operatorname{sen}(5x)}{2x}</span>, otra vez <span class=\"tex\">\\frac00</span>. L'Hôpital: <span class=\"tex\">\\frac{-25\\cos(5x)}{2}\\to-\\frac{25}{2}</span>.<br>\nContinua en <span class=\"tex\">0</span>: <span class=\"tex\">k-\\frac12=-\\frac{25}{2}\\Rightarrow k=-\\frac{25}{2}+\\frac12=-12</span>."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 28/04/2025 · tema 1 · ej. 5a</span>Sea la función <span class=\"tex\">f(x)=\\ln(x-4)+\\dfrac{3}{x-4}+2</span>, sobre intervalos de crecimiento y decrecimiento: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span><ul><li><span class=\"tex\">f</span> decrece en el intervalo <span class=\"tex\">(-\\infty;7)</span></li><li><span class=\"tex\">f</span> crece en el intervalo <span class=\"tex\">(4;7)</span></li><li><span class=\"tex\">f</span> decrece en el intervalo <span class=\"tex\">(4;+\\infty)</span></li><li><span class=\"tex\">f</span> crece en el intervalo <span class=\"tex\">(7;+\\infty)</span></li></ul>",
  "ans": "<span class=\"tex\">f</span> crece en el intervalo <span class=\"tex\">(7;+\\infty)</span>",
  "sol": "<span class=\"tex\">f(x)=\\ln(x-4)+\\frac{3}{x-4}+2</span>, con <span class=\"tex\">\\operatorname{Dom}f=(4;+\\infty)</span> (por el logaritmo y el denominador).<br>\nDerivada: <span class=\"tex\">f'(x)=\\frac1{x-4}-\\frac3{(x-4)^2}=\\frac{(x-4)-3}{(x-4)^2}=\\frac{x-7}{(x-4)^2}</span>. Se anula en <span class=\"tex\">x=7</span>. El denominador es positivo, así que <span class=\"tex\">f'&lt;0</span> en <span class=\"tex\">(4;7)</span> y <span class=\"tex\">f'&gt;0</span> en <span class=\"tex\">(7;+\\infty)</span>.<br>\n<span class=\"tex\">f</span> decrece en <span class=\"tex\">(4;7)</span> y crece en <span class=\"tex\">(7;+\\infty)</span>. La correcta es la (D).<br>\n(A) decrece en <span class=\"tex\">(-\\infty;7)</span>: la función no está definida para <span class=\"tex\">x\\leq4</span>, así que no se puede afirmar nada en ese intervalo (sólo decrece en <span class=\"tex\">(4;7)</span>).<br>\n(B) crece en <span class=\"tex\">(4;7)</span>: ahí <span class=\"tex\">f'&lt;0</span>, decrece.<br>\n(C) decrece en <span class=\"tex\">(4;+\\infty)</span>: a partir de <span class=\"tex\">7</span> crece."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 28/04/2025 · tema 1 · ej. 5b</span>Sea la función <span class=\"tex\">f(x)=\\ln(x-4)+\\dfrac{3}{x-4}+2</span>: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span><ul><li>en <span class=\"tex\">x=0</span> se realiza un mínimo</li><li>en <span class=\"tex\">x=7</span> se realiza un mínimo</li><li>en <span class=\"tex\">x=4</span> se realiza un máximo</li><li>en <span class=\"tex\">x=9</span> se realiza un mínimo</li></ul>",
  "ans": "en <span class=\"tex\">x=7</span> se realiza un mínimo",
  "sol": "Del estudio anterior: <span class=\"tex\">f'</span> pasa de negativa a positiva en <span class=\"tex\">x=7</span>, entonces hay un <b>mínimo</b> en <span class=\"tex\">x=7</span>. La correcta es la (B).<br>\n(A) <span class=\"tex\">x=0</span> no pertenece al dominio <span class=\"tex\">(4;+\\infty)</span>.<br>\n(C) máximo en <span class=\"tex\">x=4</span>: <span class=\"tex\">x=4</span> no pertenece al dominio y a su derecha <span class=\"tex\">f</span> decrece, no hay máximo.<br>\n(D) <span class=\"tex\">x=9</span>: <span class=\"tex\">f'(9)=\\frac{2}{25}\\neq0</span>, no es crítico."
 },
 {
  "st": "<span class=\"q-origen\">Examen real · 1er parcial del 28/04/2025 · tema 1 · ej. 5c</span>Sea la función <span class=\"tex\">f(x)=\\ln(x-4)+\\dfrac{3}{x-4}+2</span>. La imagen de la función es: <span class=\"q-origen\" style=\"display:inline\">(1 punto)</span><ul><li><span class=\"tex\">(-\\infty;7]</span></li><li><span class=\"tex\">[f(7);+\\infty)</span></li><li><span class=\"tex\">[f(4);+\\infty)</span></li><li><span class=\"tex\">(4;+\\infty)</span></li></ul>",
  "ans": "<span class=\"tex\">[f(7);+\\infty)</span>",
  "sol": "Valor en el mínimo: <span class=\"tex\">f(7)=\\ln3+\\frac33+2=3+\\ln3\\approx4{,}10</span>.<br>\nLímites en los bordes: cuando <span class=\"tex\">x\\to4^+</span>, <span class=\"tex\">f(x)=\\frac{1}{x-4}\\big(3+(x-4)\\ln(x-4)\\big)\\to+\\infty</span>, porque <span class=\"tex\">(x-4)\\ln(x-4)\\to0</span> y entonces el corchete tiende a <span class=\"tex\">3</span> mientras <span class=\"tex\">\\frac1{x-4}\\to+\\infty</span>. Cuando <span class=\"tex\">x\\to+\\infty</span>, <span class=\"tex\">\\ln(x-4)\\to+\\infty</span> y <span class=\"tex\">\\frac3{x-4}\\to0</span>: <span class=\"tex\">f\\to+\\infty</span>.<br>\n<span class=\"tex\">f</span> baja desde <span class=\"tex\">+\\infty</span> hasta el mínimo <span class=\"tex\">f(7)</span> y vuelve a subir a <span class=\"tex\">+\\infty</span>: toma todos los valores desde <span class=\"tex\">f(7)</span> hacia arriba. <span class=\"tex\">\\operatorname{Im}f=[f(7);+\\infty)</span>. La correcta es la (B).<br>\n(A) <span class=\"tex\">(-\\infty;7]</span> mezcla el <span class=\"tex\">x</span> del mínimo con valores de <span class=\"tex\">f</span> y además la función no es acotada hacia arriba.<br>\n(C) <span class=\"tex\">[f(4);+\\infty)</span>: <span class=\"tex\">f(4)</span> no existe, <span class=\"tex\">4</span> no está en el dominio.<br>\n(D) <span class=\"tex\">(4;+\\infty)</span> es el dominio, no la imagen."
 }
]);

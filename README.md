# Shader Generativo Tiny (<512 bytes)

## 👤 Autor y asignatura

**Autor:** Alberto José Rodríguez Ruano  
**Universidad:** ULPGC — Grado en Ingeniería Informática  
**Asignatura:** Informática Gráfica

---

# Introducción

Este documento describe en detalle el desarrollo, motivación, funcionamiento interno y optimización de un *shader generativo tiny* cuyo tamaño final es **inferior a 512 bytes**. Este trabajo surge como una evolución de un shader más complejo utilizado en una práctica universitaria (semana 8), adaptado ahora a un formato ultracompacto compatible con *The Book of Shaders* y sistemas GLSL ES 1.0.

El objetivo principal fue trasladar conceptos visuales avanzados —como patrones energéticos, interferencias, color cycling y aberración cromática— a un fragment shader extremadamente pequeño, sin sacrificar expresividad visual.

---

# Motivación artística y conceptual

La estética utilizada está fuertemente inspirada en:

* La **energía fluctuante** de las espadas láser de *Star Wars*
* La vibración interna y la turbulencia de plasma
* La presencia de *scanlines* y distorsiones holográficas
* El brillo pulsante propio de estructuras energéticas inestables

Todo esto debía quedar condensado en un shader diminuto, optimizado al extremo y sin dependencias adicionales.

---

# Shader final (<512 bytes)

```glsl
#ifdef GL_ES
precision mediump float;
#endif
uniform float u_time;
uniform vec2 u_resolution;
void main(){
vec2 s=gl_FragCoord.xy/u_resolution;
float t=u_time,a=step(.6,mod(s.y*25.-t*3.,1.));
float f=(sin(t*40.)*.05+.95)*(sin(t*23.+s.y*10.)*.05+.95);
float i=sin(s.y*40.+t*8.)*.2+.8;
float w=sin(t+s.y*3.)*.5+.5;
vec3 c=mix(vec3(.9,.2,.3),vec3(.1,.6,1.),w);
c=mix(c,vec3(.8,.9,.2),sin(t*2.+s.y*6.)*.5+.5);
float h=sin(s.x*4.+t)*.1;
c.r+=h;c.b-=h*.5;
gl_FragColor=vec4(c*i*f*(.7+.3*a),1.);
}
```

---

# Explicación detallada del shader

## 1. Normalización de coordenadas

Se toma la posición del fragmento y se divide entre la resolución:

```glsl
vec2 s = gl_FragCoord.xy / u_resolution;
```

Esto permite trabajar en un sistema independiente de resolución (0–1).

---

## 2. Generación de *stripes* energéticas

Se combinan `mod` y `step` para obtener líneas activas:

```glsl
a = step(.6, mod(s.y * 25. - t * 3., 1.));
```

* `s.y * 25.` → aumenta la frecuencia vertical
* `mod(…,1.)` → crea repetición
* `step(.6, …)` → define encendido/apagado visual

El resultado funciona como un “pulso energético” vertical.

---

## 3. Doble *flicker* energético

Se usan dos funciones seno multiplicadas entre sí, cada una modulada de manera independiente:

```glsl
f = (sin(t*40.)*.05+.95) * (sin(t*23.+s.y*10.)*.05+.95);
```

Esto produce:

* Un parpadeo rápido (40 Hz)
* Un parpadeo modulado por posición vertical
* Ambos contribuyen a un ruido lumínico orgánico

---

## 4. Interferencia tipo *scanline*

```glsl
i = sin(s.y*40.+t*8.)*.2+.8;
```

Esto genera líneas horizontales muy finas, simulando pantallas CRT.

---

## 5. Selección y mezcla cromática dinámica

Dos mezclas consecutivas:

```glsl
vec3 c = mix(vec3(.9,.2,.3), vec3(.1,.6,1.), w);
c = mix(c, vec3(.8,.9,.2), sin(t*2.+s.y*6.)*.5+.5);
```

La primera mezcla interpola entre rojo–azul;
la segunda introduce tonos amarillos dinámicos.

---

## 6. Aberración cromática simplificada

Manipulando ligeramente los canales RGB:

```glsl
c.r += h;
c.b -= h*.5;
```

Esto provoca que los bordes brillantes tengan una separación leve de color, aportando realismo.

---

## 7. Composición final

```glsl
gl_FragColor = vec4(c * i * f * (.7 + .3 * a), 1.);
```

Se mezcla:

* Color base
* Interferencia vertical
* Flicker energético
* Stripes activas

El resultado: un efecto energético complejo en muy pocos bytes.

---

# 🛠️ Optimización extrema (<512 bytes)

Para encajar todo dentro del límite se aplicaron diversas técnicas:

* Eliminación de espacios innecesarios
* Reducción de nombres de variables
* Sustitución de constantes por equivalentes compactos
* Uso de valores empíricos en vez de expresiones largas
* Reutilización de resultados intermedios
* Evitar declaraciones innecesarias
* Preferencia por patrones matemáticos simples pero expresivos

El código completo se mantuvo compatible con GLSL ES 1.0, lo que permite usarlo directamente en *The Book of Shaders*, Shadertoy (modo ES), WebGL 1.0, etc.

---

# 📦 Repositorio del proyecto

La versión completa del shader original (no tiny) forma parte del siguiente repositorio:

**[https://github.com/4lbert08/Sitycleta-3d-visualization-IG](https://github.com/4lbert08/Sitycleta-3d-visualization-IG)**

Incluye integración 3D, visualización y aplicación práctica.

---

# 📚 Fuentes y referencias

* *The Book of Shaders* — Patricio González Vivo & Jen Lowe
* GLSL ES 1.0 Specification
* Investigaciones propias en efectos energéticos
* Inspiración visual basada en *Star Wars*
* IA generativa (ChatGPT) para apoyo en optimización

# ✨ Shader Generativo Tiny (\<512 bytes)

## Autor y asignatura

**Autor:** Alberto José Rodríguez Ruano  
**Universidad:** ULPGC - GII (Grado en Ingeniería Informática)  
**Asignatura:** Informática Gráfica  

------------------------------------------------------------------------

## 📌 Motivación del shader

Este shader nace como un ejercicio de síntesis visual extrema, basado en
el trabajo realizado en la práctica de la semana 8. Para esta versión
tiny, el objetivo fue condensar conceptos holográficos y energéticos en
menos de 512 bytes, asegurando compatibilidad total con *The Book of
Shaders*.

Además, la estética del shader se inspira en la energía vibrante de las
espadas láser de *Star Wars*: el pulso lumínico, la interferencia
interna y la ligera aberración en los bordes.

------------------------------------------------------------------------

## 🎨 Shader final (\<512 bytes)

``` glsl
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

------------------------------------------------------------------------

## 🧩 Explicación técnica

-   *Stripes* animadas mediante `mod` + `step`
-   Flicker energético doble combinando senoidales rápidas
-   Interferencia vertical tipo *scanlines*
-   *Color cycling* inspirado en variaciones de energía
-   Aberración cromática mínima ajustando canales RGB
-   Optimización extrema para que el shader ocupe \<512 bytes

------------------------------------------------------------------------

## 📦 Repositorio del proyecto

La versión completa del shader se ha utilizado en este proyecto

**[Enlace al repositorio](https://github.com/4lbert08/Sitycleta-3d-visualization-IG)**

------------------------------------------------------------------------

## 📚 Fuentes

-   *The Book of Shaders* (González Vivo & Lowe)\
-   GLSL ES 1.0 Specification\
-   IA Generativa - Chat GPT
-   Estética de las espadas láser de *Star Wars*


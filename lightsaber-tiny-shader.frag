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

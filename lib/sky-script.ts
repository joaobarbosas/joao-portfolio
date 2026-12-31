/**
 * Runs before first paint, so the page never flashes the wrong colours.
 * `__sky(minutes)` returns the phase for a time of day in Florianópolis and the
 * sun's or moon's height (0 to 1), using today's approximate sunrise and sunset.
 */
export const skyScript = `(function(){
function now(){var p=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).split(':');return p[0]*60+ +p[1]}
function sky(m){var h=m/60,d=(Date.now()-Date.UTC(new Date().getUTCFullYear(),0,0))/864e5,r=Math.PI/180;
var dec=-23.44*r*Math.cos(2*Math.PI*(d+10)/365),half=Math.acos(-Math.tan(-27.6*r)*Math.tan(dec))/r/15,noon=12.24,up=noon-half,down=noon+half;
var phase=h<up-.6||h>=down+.6?'night':h<up+1?'dawn':h>=down-1?'dusk':'day';
var sun=h>=up-.6&&h<down+.6,t=sun?(h-up)/(2*half):((h-down+24)%24)/(24-2*half);
return {phase:phase,height:Math.max(0,Math.sin(Math.PI*Math.min(1,Math.max(0,t))))}}
window.__sky=sky;window.__skyNow=now;document.documentElement.dataset.sky=sky(now()).phase})()`;

declare global {
  interface Window {
    __sky: (minutes: number) => { phase: string; height: number };
    __skyNow: () => number;
  }
}

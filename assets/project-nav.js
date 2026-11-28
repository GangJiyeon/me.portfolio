(function(){var nav=document.getElementById('project-nav');if(!nav)return;
var links=[].slice.call(nav.querySelectorAll('a[href^="#"]'));
var sections=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))}).filter(Boolean);
function update(){var current=null;sections.forEach(function(s){if(s.getBoundingClientRect().top<=innerHeight*.45)current=s});
links.forEach(function(a){var on=current&&a.getAttribute('href')==='#'+current.id;a.classList.toggle('active',!!on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();})();

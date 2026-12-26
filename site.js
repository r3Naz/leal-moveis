(function(){
"use strict";
var d=document,q=function(s,e){return (e||d).querySelector(s)},qa=function(s,e){return Array.prototype.slice.call((e||d).querySelectorAll(s))};
d.documentElement.classList.add("js");
var m=q(".menu"),t=q(".topo");
function fecha(){t.classList.remove("aberto");m.setAttribute("aria-expanded","false");m.textContent="Menu"}
m.addEventListener("click",function(){if(t.classList.contains("aberto"))return fecha();t.classList.add("aberto");m.setAttribute("aria-expanded","true");m.textContent="Fechar"});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&t.classList.contains("aberto")){fecha();m.focus()}});
qa(".hor tr").forEach(function(r){if(+r.dataset.d===new Date().getDay())r.className="hoje"});
var f=q("#pedido");
if(f){
 var nomes={"sala-lareira":"Sala com lareira","cozinha-azul":"Cozinha azul-escura","cozinha-verde":"Cozinha verde","entrada":"Entrada com banco","sala-escura":"Sala em madeira escura","quarto":"Quarto azul","palhinha":"Sala com palhinha","banho":"Casa de banho","ripado":"Painel ripado","aparador":"Aparador branco"};
 var p=new URLSearchParams(location.search),o=p.get("o"),k=p.get("t"),ref=Object.prototype.hasOwnProperty.call(nomes,k)?nomes[k]:"";
 if(o&&qa("option",f.que).some(function(x){return x.value===o}))f.que.value=o;
 if(ref){q("#ref").textContent="Quer algo parecido com: "+ref+".";q("#ref").hidden=false}
 var faltas={nome:"Escreva o seu nome.",que:"Escolha uma opção.",local:"Escreva a localidade onde fica a casa.",msg:"Diga-nos em poucas palavras o que procura."},campos=["nome","que","local","msg"];
 var ver=function(c){var e=f[c],x=e.value.trim()?"":faltas[c];q("#e-"+c).textContent=x;if(x)e.setAttribute("aria-invalid","true");else e.removeAttribute("aria-invalid");return !x};
 campos.forEach(function(c){f[c].addEventListener("input",function(){if(f[c].hasAttribute("aria-invalid"))ver(c)})});
 f.addEventListener("submit",function(e){e.preventDefault();
  var mau=campos.filter(function(c){return !ver(c)});if(mau.length){f[mau[0]].focus();return}
  var l=["Olá! Chamo-me "+f.nome.value.trim()+" e queria pedir um orçamento.","Para: "+f.que.selectedOptions[0].text];
  if(ref)l.push("Gostei deste trabalho do site: "+ref);
  l.push("Localidade: "+f.local.value.trim());
  if(f.med.value.trim())l.push("Medidas aproximadas: "+f.med.value.trim());
  l.push("A minha ideia: "+f.msg.value.trim());
  var u="https://wa.me/351914654786?text="+encodeURIComponent(l.join("\n"));
  q(".ok",f).textContent="Se o WhatsApp não abriu, escreva-nos para o 914\u00a0654\u00a0786.";
  var w=window.open(u,"_blank");if(w)w.opener=null;else location.href=u;
 });
}
var vm=q("#vermapa");
if(vm)vm.addEventListener("click",function(){var i=d.createElement("iframe");i.title="Mapa: Leal Móveis";i.src="https://www.google.com/maps?q=Leal+M%C3%B3veis,+Rua+Fonte+Bolido+170,+4585-149+Gandra&hl=pt-PT&z=16&output=embed";var c=q(".mapa");c.textContent="";c.appendChild(i)});
})();

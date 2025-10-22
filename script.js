let titre = document.querySelector("h1");
titre.addEventListener("click",function(){
    titre.textContent="bienvenue sur ma page";
})
 var couleur = document.getElementById("color");//input
 var texte =document.getElementById("texte");
 var btnTexte=document.getElementById("couleur_texte");
 var btnfond=document.getElementById("couleur_fond");

btnTexte.addEventListener('click',function(){//changer la couleur du texte
    const cool_heure=couleur.value ;
    texte.style.color = cool_heure;
 });
btnfond.addEventListener('click',function(){//changer la couleur du fon
    const cool_heure2 = couleur.value ;
    document.body.style.backgroundColor = cool_heure2;
 });
        
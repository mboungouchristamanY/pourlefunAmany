const btn = document.querySelector("button")
const form = document.querySelector("form")
const render = document.getElementById("render")

form.addEventListener("submit",(e) => {e.preventDefault()
    const nom = form.nom.value
    const prenom = form.prenom.value
    const age = form.age.value
    const profession = form.profession.value
    render.innerHTML= `  <h3> votre profil generé </h3><p>On vous appelle ${prenom} ${nom}.</p>
    <p> vous avez ${age} Ans et vous etes ${profession} . </p>`

} )







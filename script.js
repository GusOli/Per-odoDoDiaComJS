function carregar() {

var msg = window.document.getElementById('msg')
var img = window.document.getElementById('imagem')
var data = new Date()
var hora = data.getHours()

var hora = 16
msg.innerHTML = `Agora são ${hora} horas!`

if (hora >= 0 && hora < 12) {
    // BOM DIA!
    img.src = 'images/manha.png'
    document.body.style.background = '#eee025ff'
    document.getElementById('msg').style.color = 'white'
    document.getElementById('conteudo').style.background = '#f0d648a2'
    
    alert('Bom dia!')

}else if (hora >= 12 && hora <= 18) {
    // BOA TARDE!
    img.src = 'images/tarde.png'
    document.body.style.background = '#b48912ff'
    document.getElementById('msg').style.color = 'white'
    document.getElementById('conteudo').style.background = '#e7a71ca2'
    alert('Boa tarde!')

}else {
    // BOA NOITE!
    img.src = 'images/noite.png'
    document.body.style.background = '#2b2b30ff'
    document.getElementById('msg').style.color = 'white'
    document.getElementById('conteudo').style.background = '#534f4496'
    alert('Boa noite!')
}
}
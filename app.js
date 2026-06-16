


var iNput = document.getElementById('display');
var liSt = document.getElementById('ul_list')
var btn_add = document.getElementById('addiNg-btn');
var del_Btn = document.getElementById('del_btn')


btn_add.addEventListener('click', function () {
    
    if (iNput.value.trim() === '') {
        return;
    }
    // li value set on liSt
    var tAg = document.createElement('li');
    var meRge = document.createTextNode(iNput.value);
    tAg.appendChild(meRge);
    liSt.appendChild(tAg);
    // delete btn set on liSt
    var btns = document.createElement('button');
    var sEt = document.createTextNode('Delete');
    btns.appendChild(sEt);
    tAg.appendChild(btns);
    btns.setAttribute('class', 'btns_style');
    btns.setAttribute('onclick', 'deLete(this);')

    // edit button set on liSt
    var edit_btn = document.createElement('button');
    var edit_set = document.createTextNode('Edit');
    edit_btn.appendChild(edit_set)
    tAg.appendChild(edit_btn);
    edit_btn.setAttribute('class', 'btns_style edit-btns');
    edit_btn.setAttribute('onclick', 'edit_Items(this);');

    iNput.value = '';

})



del_Btn.addEventListener('click', function () {
    liSt.innerHTML = ''
})


function deLete(e) {
    e.parentNode.remove();
}

function edit_Items(e) {
    var gEt = prompt('ToDo List Edit', e.parentNode.firstChild.nodeValue);
    e.parentNode.firstChild.nodeValue = gEt;

}












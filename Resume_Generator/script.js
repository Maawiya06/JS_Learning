// alert("loading");
const AddworkExpe = () => {
    //console.log('adding...')
    let node = document.createElement('textarea');
    node.classList.add('form-control');
    node.classList.add('mt-2');
    node.classList.add('weField');
    node.setAttribute('placeholder', 'Enter here');

    let weOb = document.getElementById('we');
    let weAddButton = document.getElementById('weAddButton');

    weOb.insertBefore(node, weAddButton);

}

const AddTPL = () => {
    let node = document.createElement('textarea');
    node.classList.add('form-control');
    node.classList.add('mt-2');
    node.classList.add('TPField');
    node.setAttribute('placeholder', 'Enter here');

    let TPFObj = document.getElementById('TPL');
    let TBAddButton = document.getElementById('TBAddButton');
    TPFObj.insertBefore(node, TBAddButton);
}

const AddAQ = () => {
    let node = document.createElement('textarea');
    node.classList.add('form-control');
    node.classList.add('mt-2');
    node.classList.add('eqField');
    node.setAttribute('placeholder', 'Enter here');

    let AQObj = document.getElementById('AQ');
    let EqAddButton = document.getElementById('EqAddButton');
    AQObj.insertBefore(node, EqAddButton);
}

function GenerateCV(){
    //console.log("generating...");
    //1.  for NAME
    let nameField = document.getElementById("nameField").value;
    let nameT1 = document.getElementById('nameT1');
    nameT1.innerHTML = nameField;
    let nameT2 = document.getElementById('nameT2');
    nameT2.innerHTML = nameField;

    // phone number
    let phoneField = document.getElementById("phoneField").value;
    let contactT = document.getElementById('contactT');
    contactT.innerHTML = phoneField;

    // Address
    let addressField = document.getElementById('addressField').value;
    let addressT = document.getElementById('addressT');
    addressT.innerHTML = addressField;


    // links
    let linkedInField = document.getElementById('linkedInField').value;
    let LiT = document.getElementById('LiT');
    LiT.innerHTML = linkedInField;

    let githubField = document.getElementById('githubField').value;
    let GiT = document.getElementById('GiT');
    GiT.innerHTML = githubField;


    // Objective
    let objField = document.getElementById('objField').value;
    let ObjectiveT = document.getElementById('ObjectiveT');
    ObjectiveT.innerHTML = objField;

    // workexperience
    let we = document.getElementsByClassName('weField');
    let str = "";
    for(let e of we){
        str = str + `<li> ${e.value} </li>`;
    }
    document.getElementById('WeT').innerHTML = str;

    // 
}
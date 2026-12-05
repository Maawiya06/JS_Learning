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
    
}
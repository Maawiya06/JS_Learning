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

//we are basically doing thereact rom the scratch meansowhile how react actually sees and understandc jsx
//so rendering the elenment in maincontainer which again renders the element in the root


 //rendering element to root
 const maincontainer=document.querySelector('#root')


 
//function of customrener js
function customrender(element,container){
    const domElement = document.createElement (element.type)



domElement.innerHTML = element.children

domElement.setAttribute('href', element.props.href)

domElement.setAttribute('target',element.props.target)



container.appendChild(domElement)
}



//creating the element
const reactelem={
    type:'a',
    props:{
        href:'https://google.com',
        target:'_blank'
    },
    children:'click me to visit'
}



//rendering element to maincontainer
 customrender(reactelem,maincontainer)

 

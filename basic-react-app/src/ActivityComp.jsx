////creating a component which prints hello in a color given whihch is different
function ActivityComp({username,colour}){

    return(
        
        <h1 style={{color:colour}}>Helloo miss/mr {username}</h1>

        

    )
}
export default ActivityComp;
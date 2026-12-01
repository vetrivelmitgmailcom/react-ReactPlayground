
function CreateList(props) {
    return <li>Car {props.order} brand is { props.ele }</li>;
  }
  

export default function ReactList() {
    const list1 = ['car1', 'car2', 'car3'];
    const list2 = [ {id: 1, brand: 'Ford'},{id: 2, brand: 'BMW'},{id: 3, brand: 'Audi'}
      ];
    return (
      <>
          <h1>Who lives in my garage? <span style={{color:"red"}}>(without key)</span></h1>
          <ul>
        
           {list1.map((element) => <CreateList ele={element} />)} 
        </ul>
        <h1>Car Brand List <span style={{color:"red"}}>(with key)</span></h1>
          <ul>
          {list2.map((element) => <CreateList key={element.id} order={element.id} ele={element.brand} />)}
        </ul>
      </>
    );
  }
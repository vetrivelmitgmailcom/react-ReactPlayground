function Car() {
    return <h2>I am a Car!(Inner function component)</h2>;
  }
  
function Who() {
    return (
      <>
        <h1>Who are you?(Outer function component)</h1>
        <Car />
      </>
    );
  }

  export default Who;
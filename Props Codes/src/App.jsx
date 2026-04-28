import Props from './components/Props'


function App() {
  const names=['kamali', 'Kagabo', 'Mugisha', 'Uwimana', 'Umulisa']
  const personData=[
    {
      fname: names[0],
      age: 23 
    },
    {
      fname: names[1],
      age: 12,
    },
    {
      fname: names[2],
      age:34
    },
    {
      fname: names[3],
      age: 45
    },
    {
      fname: names[4],
      age: 67
    }
  ]
  return (
    <div>
      <Props data={personData} />
    </div>
  )
}

export default App

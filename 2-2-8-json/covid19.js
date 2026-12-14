/* JSON Demonstration Using COVID-19 Data
   Populate HTML by dynamically adding rows
 */

async function getData()
{
  const state = [];
  const positive = [];

  const tbodyEl = document.querySelector('tbody'); // select <tbody> element

  const data = await fetch('covid19.json')
  .then(data => data.json())
  .then(data => {
    //console.log(data);

    for(let i = 0; i < data.length; i++)
    {
      state.push(data[i].state);
      positive.push(data[i].positive);
      console.log(state[i], positive[i]);
    
      tbodyEl.innerHTML += `
      <tr>
        <td class = "state">${state[i]}</td>
        <td class = "positives">${positive[i]}</td>
      </tr>`;
    }
  })
}

getData();
/* JSON Demonstration Using COVID-19 Data
   Populate HTML by dynamically adding rows
 */

async function getData()
{
  const state = [];
  const positive = [];
  const hospitalized = [];

  sum_of_positives = 0;
  sum_of_currently_hospitalized = 0;

  const tbodyEl = document.querySelector('tbody'); // select <tbody> element
  const averagesEl = document.querySelector('#averages'); // select element with id="averages"

  const data = await fetch('covid19.json')
  .then(data => data.json())
  .then(data => {
    //console.log(data);

    for(let i = 0; i < data.length; i++)
    {
      state.push(data[i].state);
      positive.push(data[i].positive);
      hospitalized.push(data[i].hospitalizedCurrently);

      // increment the sum of positive cases and currently hospitalized cases
      sum_of_positives += data[i].positive;
      sum_of_currently_hospitalized += data[i].hospitalizedCurrently;
      console.log(state[i], positive[i], hospitalized[i]);

      tbodyEl.innerHTML += `
      <tr>
        <td class = "state">${state[i]}</td>
        <td class = "positives">${positive[i]}</td>
      </tr>`;
    }
  })

  // calculate average number of positive cases
  const average = sum_of_positives / positive.length;
  console.log(`Average number of positive cases: ${Math.round(average)}`);

  // calculate the average of the number of currently hospitalized cases
  const hospitalizedAverage = sum_of_currently_hospitalized / hospitalized.length;
  console.log(`Average number of currently hospitalized cases: ${Math.round(hospitalizedAverage)}`);

  averagesEl.innerHTML = `
    <p>Average number of positive cases: ${Math.round(average)}</p>
    <p>Average number of currently hospitalized cases: ${Math.round(hospitalizedAverage)}</p>
  `;

  return {state, positive};
}

async function createChart()
{
    const data = await getData()
    const lineChart = document.getElementById('lineChart');     // Get the html element that will hold the chart    
    
    const myChart = new Chart(lineChart, 
    {    
        type: 'line',
        data: 
        {                               // Define data
            labels: data.state,        // x-axis labels
            datasets: 
            [ 
                {
                    label:    'COVID-19 Positive Cases',     // Dataset label for legend
                    data:     data.positive,    // Reference to array of y-values
                    fill:     true,           // Fill area under the linechart (true = yes, false = no)
                    backgroundColor:  'rgba(255, 55, 0, 0.2)',    // Color for data marker
                    borderColor:      'rgb(255, 0, 0)',      // Color for data marker border
                    borderWidth:      1,   // Data marker border width
                    tension:          0.3  // Curve the line between points
                },
            ]
        },
        options: 
        {                        // Define display chart display options 
            responsive: true,             // Re-size based on screen size
            maintainAspectRatio: false,
            
            scales: 
            {                     // Display options for x & y axes
                x: 
                {                      // x-axis properties
                    title: 
                    {
                        display: true,
                        text: 'State',     // x-axis title
                        font: 
                        {                   // font properties
                            size: 18
                        },
                        color: 'black'
                    },
                    ticks: 
                    {
                        autoSkip: false,
                        color: 'black',
                        font: 
                        {
                            size: 9
                        }
                    },
                    grid: 
                    {                       // x-axis grid properties
                        color: '#e7e7e7'
                    }
                },
                y: 
                {                              // y-axis properties
                    title: 
                    {
                        display: true,                          
                        text: 'COVID-19 Positive Cases',  // y-axis title
                        color: 'black',     
                        font: 
                        {
                            size: 18
                        },
                    },
                    ticks: 
                    {                  
                        //maxTicksLimit: data.positive.length / 10,    
                        font: 
                        {
                            size: 12
                        },
                        color: 'black'
                    },
                    grid: 
                    {                       // y-axis gridlines
                        color: '#e7e7e7'
                    }
                }
            },
            plugins: 
            {                  // Display options for title and legend
                title: 
                {
                    display: true,
                    text: 'COVID-19 Positive Cases vs. State',
                    font: 
                    {
                        size: 24,
                    },
                    color: '#black',
                    padding: 
                    {
                        top: 10,
                        bottom: 30
                    }
                }
            }
        }       
    });
}

createChart();
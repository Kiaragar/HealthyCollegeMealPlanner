const API_KEY = "NFS4OL73kUAxN8JdfBqQNA==o4HHBh9TSUMHAFQU";

function searchFood() 
{
    var food = document.getElementById("foodInput").value;
    var results = document.getElementById("results");
    results.innerHTML = "";
    
    if (food === "") 
        {
            alert("Please enter a food");
            return;
        }
        
        fetch("https://api.calorieninjas.com/v1/nutrition?query=" + food, 
            {
                headers: {"X-Api-Key": API_KEY}
            })
            
            .then(function(response) 
            {
                return response.json();
            })
            
            .then(function(data) 
            {
                if (data.items.length === 0) 
                    {
                        results.innerHTML = "<p>No results found</p>";
                        return;
                    }
                    for (var i = 0; i < data.items.length; i++) 
                        {
                            var item = data.items[i];
                            var card = document.createElement("div");
                            card.className = "col-md-4 mb-3";
                            card.innerHTML = "<div class='card p-3'>" +
                            "<h4>" + item.name + "</h4>" +
                            "<p>Calories: " + item.calories + "</p>" +
                            "<p>Protein: " + item.protein_g + "g</p>" +
                            "<p>Carbs: " + item.carbohydrates_total_g + "g</p>" +
                            "<p>Fat: " + item.fat_total_g + "g</p>" +"</div>";
                            results.appendChild(card);
                        }
                    })
                    .catch(function(error) 
                    {
                        console.log(error);
                        alert("Error loading data");
                    });
                }

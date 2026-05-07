const API_KEY = "NFS4OL73kUAxN8JdfBqQNA==o4HHBh9TSUMHAFQU";

function getRecipe(food) 
{
    var results = document.getElementById("recipeResults");
    
    results.innerHTML = "";
    
    fetch("https://api.calorieninjas.com/v1/nutrition?query=" + food, 
        { headers: {"X-Api-Key": API_KEY}
    })
    
    .then(function(response) 
    {
        return response.json();
    })
    
    .then(function(data) 
    {
        for (var i = 0; i < data.items.length; i++) 
            {
                var item = data.items[i];
                var card = document.createElement("div");
                card.className = "col-md-4 mb-3";
                card.innerHTML =
                "<div class='card p-3'>" +
                "<h5>" + item.name + "</h5>" +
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
            alert("Error loading recipes");
        });
    }
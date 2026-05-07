const API_KEY = "NFS4OL73kUAxN8JdfBqQNA==o4HHBh9TSUMHAFQU";

var currentMeal = [];

function addFood() 
{
    var food = document.getElementById("mealInput").value;
    var results = document.getElementById("mealResults");
    
    if (food === "") 
        {
            alert("Enter food");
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
                for (var i = 0; i < data.items.length; i++) 
                    {
                        var item = data.items[i];
                        currentMeal.push(item);
                        var card = document.createElement("div");
                        card.className = "col-md-4 mb-3";
                        card.innerHTML = "<div class='card p-3'>" +
                        "<h5>" + item.name + "</h5>" +
                        "<p>Calories: " + item.calories + "</p>" +
                        "<p>Protein: " + item.protein_g + "g</p>" +
                        "<p>Carbs: " + item.carbohydrates_total_g + "g</p>" +
                        "<p>Fat: " + item.fat_total_g + "g</p>" +"</div>";
                        results.appendChild(card);
                    }
                    updateTotals();
                })
                
                .catch(function(error) 
                {
                    console.log(error);
                    alert("Error");
                });
            }
            
            function updateTotals() 
            {
                var cal = 0;
                var protein = 0;
                var carbs = 0;
                var fat = 0;
                
                for (var i = 0; i < currentMeal.length; i++) 
                    {
                        cal += currentMeal[i].calories;
                        protein += currentMeal[i].protein_g;
                        carbs += currentMeal[i].carbohydrates_total_g;
                        fat += currentMeal[i].fat_total_g;
                    }
                    
                    document.getElementById("totalCalories").innerHTML = "Calories: " + cal.toFixed(1);
                    document.getElementById("totalProtein").innerHTML = "Protein: " + protein.toFixed(1) + "g";
                    document.getElementById("totalCarbs").innerHTML = "Carbs: " + carbs.toFixed(1) + "g";
                    document.getElementById("totalFat").innerHTML = "Fat: " + fat.toFixed(1) + "g";
                }
                
                function saveMeal() 
                {
                    var saved = JSON.parse(localStorage.getItem("savedMeals")) || [];
                    var name = document.getElementById("mealName").value;
                    var meal = 
                    {
                        name: name,
                        items: currentMeal
                    };
                    
                    saved.push(meal);
                    
                    localStorage.setItem("savedMeals", JSON.stringify(saved));
                    
                    alert("Saved!");
                }
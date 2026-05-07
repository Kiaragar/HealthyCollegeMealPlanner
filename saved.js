var savedMealsDiv = document.getElementById("savedMeals");

var savedMeals = JSON.parse(localStorage.getItem("savedMeals")) || [];

display();

function display() 
{
    savedMealsDiv.innerHTML = "";

    if (savedMeals.length === 0) 
        {
            savedMealsDiv.innerHTML = "<p>No saved meals</p>";
            return;
        }
        
        for (var i = 0; i < savedMeals.length; i++) 
            {
                var meal = savedMeals[i];
                var cal = 0;
                var protein = 0;
                var carbs = 0;
                var fat = 0;
                var foodList = "";
                
                for (var j = 0; j < meal.items.length; j++) 
                    {
                        var item = meal.items[j];
                        cal += item.calories;
                        protein += item.protein_g;
                        carbs += item.carbohydrates_total_g;
                        fat += item.fat_total_g;
                        foodList += "<li>" + item.name + "</li>";
                    }
                    
                    var card = document.createElement("div");
                    card.className = "col-md-6 mb-3";
                    card.innerHTML = "<div class='card p-3'>" +
                    "<h4>" + meal.name + "</h4>" +
                    "<ul>" + foodList + "</ul>" +
                    "<p>Calories: " + cal.toFixed(1) + "</p>" +
                    "<p>Protein: " + protein.toFixed(1) + "g</p>" +
                    "<p>Carbs: " + carbs.toFixed(1) + "g</p>" +
                    "<p>Fat: " + fat.toFixed(1) + "g</p>" +
                    "<button class='btn delete-btn mt-2' onclick='deleteMeal(" + i + ")'>" +
                    "Delete Meal" +"</button>" +"</div>";
                    savedMealsDiv.appendChild(card);
                }
            }
            
            function deleteMeal(index) 
            {
                savedMeals.splice(index, 1);
                localStorage.setItem("savedMeals", JSON.stringify(savedMeals));
                display();
            }



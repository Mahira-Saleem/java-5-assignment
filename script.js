
document.write("<h3>1 & 2. add, subtract, multiply, divide, and modulus</h3>");
        var num1 = 10;
        var num2 = 5;
        var sum = num1 + num2;
        document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");
        var sub = num1 - num2;
        document.write("Subtraction of " + num1 + " and " + num2 + " is " + sub + "<br>");
        var multi = num1 * num2;
        document.write("Multiplication of " + num1 + " and " + num2 + " is " + multi + "<br>");
        var divide = num1 / num2;
        document.write("Division of " + num1 + " and " + num2 + " is " + divide + "<br>");
        var mod = num1 % num2; //modulus
        document.write("Modulus of " + num1 + " and " + num2 + " is " + mod + "<br><hr>");

       
        var myVar;
        document.write("<h3>3. Variable</h3>");
        document.write("Value after variable declaration is: " + myVar + "<br>");
        myVar = 5;
        document.write("Initial value: " + myVar + "<br>");
        myVar++;
        document.write("Value after increment is: " + myVar + "<br>");
        myVar = myVar + 7;
        document.write("Value after addition is: " + myVar + "<br>");
        myVar--;
        document.write("Value after decrement is: " + myVar + "<br>");
        var remainder = myVar % 3;
        document.write("The remainder is: " + remainder + "<br><hr>");

        var ticketPrice = 600;
        var totalTickets = 5;
        var totalCost = ticketPrice * totalTickets;
        document.write("<h3>4. Movie Tickets</h3>");
        document.write("Total cost to buy " + totalTickets + " tickets to a movie is " + totalCost + " PKR<br><hr>");

       //  (Table of 8)
        var tableNum = 8;
        document.write("<h3>5. Table of " + tableNum + "</h3>");
        document.write(tableNum + " x 1 = " + (tableNum * 1) + "<br>");
        document.write(tableNum + " x 2 = " + (tableNum * 2) + "<br>");
        document.write(tableNum + " x 3 = " + (tableNum * 3) + "<br>");
        document.write(tableNum + " x 4 = " + (tableNum * 4) + "<br>");
        document.write(tableNum + " x 5 = " + (tableNum * 5) + "<br>");
        document.write(tableNum + " x 6 = " + (tableNum * 6) + "<br>");
        document.write(tableNum + " x 7 = " + (tableNum * 7) + "<br>");
        document.write(tableNum + " x 8 = " + (tableNum * 8) + "<br>");
        document.write(tableNum + " x 9 = " + (tableNum * 9) + "<br>");
        document.write(tableNum + " x 10 = " + (tableNum * 10) + "<br><hr>");

       
        var celsius = 30;
        var fahrenheit_C = (celsius * 9 / 5) + 32;
        var fahrenheit = 86;
        var celsius_F = (fahrenheit - 32) * 5 / 9;
        document.write("<h3>6. Temperature Converter</h3>");
        document.write(celsius + "°C is " + fahrenheit_C + "°F<br>");
        document.write(fahrenheit + "°F is " + celsius_F + "°C<br><hr>");

       
        var item1Price = 650;
        var item2Price = 100;
        var item1Qty = 3;
        var item2Qty = 7;
        var shippingCharges = 150;
        var totalCartCost = (item1Price * item1Qty) + (item2Price * item2Qty) + shippingCharges;
        document.write("<h3>7. Shopping Cart</h3>");
        document.write("Price of item 1 is " + item1Price + "<br>");
        document.write("Quantity of item 1 is " + item1Qty + "<br>");
        document.write("Price of item 2 is " + item2Price + "<br>");
        document.write("Quantity of item 2 is " + item2Qty + "<br>");
        document.write("Shipping Charges " + shippingCharges + "<br><br>");
        document.write("Total cost of your order is " + totalCartCost + "<br><hr>");


        var totalMarks = 980;
        var marksObtained = 804;
        var percentage = (marksObtained / totalMarks) * 100;
        document.write("<h3>8. Marks Sheet</h3>");
        document.write("Total marks: " + totalMarks + "<br>");
        document.write("Marks obtained: " + marksObtained + "<br>");
        document.write("Percentage: " + percentage + "%<br><hr>");


        var usd = 10;
        var sar = 25;
        var totalPkr = (usd * 278) + (sar * 74);
        document.write("<h3>9. Currency in PKR</h3>");
        document.write("Total Currency in PKR: " + totalPkr + "<br><hr>");


        var initialNum = 5;
        var finalResult = ((initialNum + 5) * 10) / 2;
        document.write("<h3>10. All in One Expression</h3>");
        document.write("Result: " + finalResult + "<br><hr>");


        var currentYear = 2026;
        var birthYear = 2007;
        var age1 = currentYear - birthYear;
        var age2 = age1 - 1;
        document.write("<h3>11. Age Calculator</h3>");
        document.write("Current Year: " + currentYear + "<br>");
        document.write("Birth Year: " + birthYear + "<br>");
        document.write("They are either " + age1 + " or " + age2 + " years old.<br><hr>");


       //  circumference = 2 x pi x radius;
        var radius = 20;
        var pi = 3.142;
        var circumference = 2 * pi * radius; 
        var area = pi * radius * radius;
        document.write("<h3>12. The Geometrizor</h3>");
        document.write("Radius of a circle: " + radius + "<br>");
        document.write("The circumference is: " + circumference + "<br>");
        document.write("The area is: " + area + "<br>");


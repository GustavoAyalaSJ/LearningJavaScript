function CelsiusFahrenheit(){
    let celsius;

    for (let fahrenheit = 50.0; fahrenheit <= 150.0; fahrenheit++){
        celsius = 5.0* (fahrenheit - 32.0) / 9.0;
        alert(fahrenheit+ "   ||   "+ celsius, "\n");
    };
}
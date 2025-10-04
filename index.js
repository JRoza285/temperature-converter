

function convertToCelcius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}

function describeTemperature(fahrenheit) {
    const celsius = convertToCelcius(fahrenheit);

    let description;

    if (celsius < 0) {
  description = "its time to put on your mittens and go ice fishing!";
 } else if (celsius < 20) {
    description = "fall is starting to roll in and leaves are beginning to change!";
 } else if (celsius < 30) {
    description = "a cozy comfortable warm";
 } else if (celsius < 40) {
    description = "standing on the beach, at the equator, in mid day.";
 } else {
    description = "standing on the surface of the sun!";
 }
  return `${fahrenheit} degrees fahrenheit is equal to ${celsius} degrees celsius, which feels like ${description}`;

}

const fahrenheit = prompt("fahrenheit");
const description = describeTemperature(fahrenheit);
alert(description);


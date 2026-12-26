// Ideas people can tap to add. Edit freely.
// Each one: name, kind (move, play, make, relax, home, screen), place (in, out, any), minutes to choose from.
window.FUN_IDEAS = [
  ['Take a walk', 'move', 'out', [10, 20]], ['Exercise', 'move', 'any', [10, 20]], ['Dance party', 'move', 'in', [5, 10]], ['Stretch', 'move', 'any', [5, 10]], ['Ride a bike', 'move', 'out', [20, 30]], ['Jump rope', 'move', 'out', [5, 10]], ['Shoot hoops', 'move', 'out', [15, 30]], ['Obstacle course', 'move', 'any', [15, 20]],
  ['Swing', 'play', 'out', [10, 20, 30]], ['Go to the park', 'play', 'out', [30, 45, 60]], ['Board game', 'play', 'in', [30, 45]], ['Card game', 'play', 'in', [15, 20]], ['Building blocks', 'play', 'in', [20, 30]], ['Puzzle', 'play', 'in', [20, 30]], ['Hide and seek', 'play', 'any', [15, 20]], ['Toy cars', 'play', 'in', [15, 20]], ['Play catch', 'play', 'out', [10, 15]], ['Bubbles', 'play', 'out', [10]],
  ['Coloring', 'make', 'in', [15, 30]], ['Draw something', 'make', 'in', [15, 20]], ['Play dough', 'make', 'in', [15, 20]], ['Paint', 'make', 'in', [20, 30]], ['Bake something', 'make', 'in', [45, 60]], ['Play music', 'make', 'in', [10, 20]], ['Take photos', 'make', 'any', [10, 15]], ['Write a story', 'make', 'in', [15, 20]],
  ['Massage', 'relax', 'in', [5, 10]], ['Read a book', 'relax', 'any', [15, 20, 30]], ['Listen to music', 'relax', 'any', [10, 20]], ['Slow breathing', 'relax', 'any', [5]], ['Warm bath', 'relax', 'in', [20, 30]], ['Sit outside', 'relax', 'out', [10, 15]], ['Pet the cat or dog', 'relax', 'any', [5, 10]], ['Watch the clouds', 'relax', 'out', [10]],
  ['Rake leaves', 'home', 'out', [10, 15]], ['Gardening', 'home', 'out', [15, 20]], ['Water the plants', 'home', 'any', [5, 10]], ['Tidy one spot', 'home', 'in', [5, 10]], ['Wash the car', 'home', 'out', [20, 30]], ['Feed the birds', 'home', 'out', [5, 10]],
  ['Minecraft', 'screen', 'in', [30, 45]], ['Halo', 'screen', 'in', [30, 45]], ['Xbox', 'screen', 'in', [30, 45]], ['Watch a show', 'screen', 'in', [30]], ['Movie', 'screen', 'in', []], ['Phone or tablet game', 'screen', 'in', [10, 15]], ['Video call someone', 'screen', 'in', [10, 20]]
];
// Works out a kind and a place for something typed in, from words in its name.
window.guessFun = name => {
  const n = String(name).trim().toLowerCase(), hit = window.FUN_IDEAS.find(i => i[0].toLowerCase() === n); if (hit) return { kind: hit[1], place: hit[2] };
  const kind = /xbox|halo|minecraft|fortnite|roblox|nintendo|switch|playstation|video|\btv\b|movie|show|tablet|computer|phone|youtube|stream|arcade/.test(n) ? 'screen' : /rak(e|ing)|garden|weed|mow|shovel|clean|tidy|dishes|laundry|plant|sweep|organi[sz]e/.test(n) ? 'home' : /massage|read|nap|bath|breath|meditat|music|relax|rest|tea|cloud|quiet/.test(n) ? 'relax' : /walk|run|jog|exercise|stretch|danc|bike|biking|yoga|swim|hik|workout|jump|hoops|basketball|soccer|football|skat/.test(n) ? 'move' : /color|draw|paint|craft|bak(e|ing)|cook|knit|sew|build a|lego|clay|dough|write|photo|print/.test(n) ? 'make' : 'play';
  const place = /outside|park|swing|slide|\brak|garden|weed|mow|shovel|\bbik|hik|catch|hoops|sled|snow|\bwalk|playground|beach|car wash/.test(n) ? 'out' : kind === 'screen' ? 'in' : 'any';
  return { kind, place };
};

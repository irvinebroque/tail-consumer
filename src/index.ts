export default {
	async tail(events) {
		console.log(events);
	  fetch("https://example.com/endpoint", {
		method: "POST",
		body: JSON.stringify(events),
	  })
	}
  }
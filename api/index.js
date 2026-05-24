import server from "../dist/server/server.js";

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  try {
    const protocol = req.headers["x-forwarded-proto"] || "http";
    const host = req.headers["x-forwarded-host"] || req.headers.host;
    const url = `${protocol}://${host}${req.url}`;

    const headers = {};
    for (const [key, value] of Object.entries(req.headers)) {
      if (value !== undefined) {
        headers[key] = Array.isArray(value) ? value.join(", ") : value;
      }
    }

    const options = {
      method: req.method,
      headers: headers,
      // Request constructor expects duplex: 'half' for streaming requests
      duplex: "half",
    };

    if (req.method !== "GET" && req.method !== "HEAD") {
      options.body = req;
    }

    const webRequest = new Request(url, options);
    const webResponse = await server.fetch(webRequest);

    res.statusCode = webResponse.status;
    
    // Copy headers to response
    webResponse.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });

    // Send the response body
    const arrayBuffer = await webResponse.arrayBuffer();
    res.end(Buffer.from(arrayBuffer));
  } catch (error) {
    console.error("Serverless Node handler error:", error);
    res.statusCode = 500;
    res.end("Internal Server Error");
  }
}

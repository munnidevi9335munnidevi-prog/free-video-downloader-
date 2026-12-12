export default {
  async fetch(request) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/status") {
      return Response.json(
        {
          success: true,
          message: "Video Downloader Backend is running"
        },
        { headers: cors }
      );
    }

    return Response.json(
      {
        success: true,
        message: "Free Video Downloader API"
      },
      { headers: cors }
    );
  }
};

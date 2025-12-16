import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    level: 2,
    credentials: {
      id: "dark_user_02",
      password: "flag{api_leak_success}"
    },
    hint: "You were not supposed to find this 👀"
  });
}

import jwtEncode from "jwt-encode";
import Cookies from "js-cookie";

export const generateAndSaveToken = (payload, secret = "my_secret_key", days = 7) => {
    const token = jwtEncode(payload, secret);
    Cookies.set("authToken", token, {
        expires: days,
        secure: true,
        sameSite: "strict",
    });

    return token;
};

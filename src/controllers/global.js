import axios from "axios";

let host = "https://gateway." + location.hostname.split(".").slice(-2).join(".")
const api = function ({ url, method = 'GET', data = {}, params = {}, auth = '' }) {
    let headers = {
        "Content-Type": "application/json",
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    }
    if (auth) headers.Authorization = `Bearer ${auth}`

    return axios({
        url: host + url,
        method,
        data: JSON.stringify(data),
        params,
        headers,
        withCredentials: true
    }).then(res => {
        return res.data
    }).catch(err => {
        console.log("API Error Detail:", err.response?.data);
        return { error: true, message: err.message, subcode: err.subcode }
    })
}

Object.assign(window, { api })


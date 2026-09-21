// 1
async function fetchUserData(userId) {
    try {
        const response = await fetch(`http://jsonplaceholder.typicode.com/users/${userId}`);
        if (!response.ok) {
            throw new Error(`HTTP Error! status : ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch user data : ', error.message);
        throw error;
    }
}

const start = Date.now();

const userIds = [1, 2, 3];
const userPromises = userIds.map((id) => fetchUserData(id));
const results = await Promise.all(userPromises);

const timeMs = Date.now() - start;
console.log(timeMs);

// 2
async function fetchAllData(urls) {
    try {
        const fetchPromises = urls.map(async (url) => {
            const res = await fetch(url);
            if(!res.ok) throw new Error(`HTTP Error! status : ${res.status}`);
            return await res.json();
        });
        
        return await Promise.all(fetchPromises);
    } catch (error) {
        console.error('Failed to fetching data', error);
        throw error;
    }
}

const urls = [
    'http://jsonplaceholder.typicode.com/users/1',
    'http://jsonplaceholder.typicode.com/users/2',
    'http://jsonplaceholder.typicode.com/users/3',
];
console.log(await fetchAllData(urls));
function calcScore(a) {
    let exp = a.experience * 10;
    if (exp > 100)
        exp = 100;

    return a.skills * 0.4 + a.test * 0.3 + exp * 0.2 + a.english * 0.1;
}

function merge(arr, left, mid, right) {
    let n1 = mid - left + 1;
    let n2 = right - mid;
    let L = [];
    let R = [];

    for (let i = 0; i < n1; i++)
        L[i] = arr[left + i];
    for (let j = 0; j < n2; j++)
        R[j] = arr[mid + 1 + j];

    let i = 0, j = 0, k = left;

    while (i < n1 && j < n2) {
        if (L[i].score >= R[j].score)
            arr[k++] = L[i++];
        else
            arr[k++] = R[j++];
    }

    while (i < n1)
        arr[k++] = L[i++];
    while (j < n2)
        arr[k++] = R[j++];
}

function mergeSort(arr, left, right) {
    if (left < right) {
        let mid = left + Math.floor((right - left) / 2);
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

function partition(arr, low, high) {
    let pivot = arr[high].score;
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (arr[j].score > pivot) {
            i++;
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }

    let temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;

    return i + 1;
}

function quickSort(arr, low, high) {
    if (low < high) {
        let p = partition(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }
}

function insertionSort(arr, n) {
    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j].score < key.score) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}

function insertionSortById(arr, n) {
    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j].id > key.id) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}

function binarySearch(arr, n, id) {
    let low = 0;
    let high = n - 1;

    while (low <= high) {
        let mid = low + Math.floor((high - low) / 2);

        if (arr[mid].id == id)
            return mid;
        else if (arr[mid].id < id)
            low = mid + 1;
        else
            high = mid - 1;
    }

    return -1;
}

function linearSearch(arr, n, id) {
    for (let i = 0; i < n; i++) {
        if (arr[i].id == id)
            return i;
    }
    return -1;
}

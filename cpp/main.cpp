#include <iostream>
#include <iomanip>
#include <string>
#include <cstdlib>
#include <ctime>
#include <chrono>
using namespace std;
using namespace std::chrono;

struct Applicant {
    int id;
    string name;
    double skills;
    double test;
    double experience;
    double english;
    double score;
};

const int MAX = 10000;

Applicant apps[MAX];
int total = 0;

Applicant ranked[MAX];
Applicant L[MAX], R[MAX];
Applicant testData[MAX], copyData[MAX];

double calcScore(Applicant a) {
    double exp = a.experience * 10;
    if (exp > 100)
        exp = 100;

    return a.skills * 0.4 + a.test * 0.3 + exp * 0.2 + a.english * 0.1;
}

void merge(Applicant arr[], int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;

    for (int i = 0; i < n1; i++)
        L[i] = arr[left + i];
    for (int j = 0; j < n2; j++)
        R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;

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

void mergeSort(Applicant arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

int partition(Applicant arr[], int low, int high) {
    double pivot = arr[high].score;
    int i = low - 1;

    for (int j = low; j < high; j++) {
        if (arr[j].score > pivot) {
            i++;
            Applicant temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }

    Applicant temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;

    return i + 1;
}

void quickSort(Applicant arr[], int low, int high) {
    if (low < high) {
        int p = partition(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }
}

void insertionSort(Applicant arr[], int n) {
    for (int i = 1; i < n; i++) {
        Applicant key = arr[i];
        int j = i - 1;

        while (j >= 0 && arr[j].score < key.score) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}

void insertionSortById(Applicant arr[], int n) {
    for (int i = 1; i < n; i++) {
        Applicant key = arr[i];
        int j = i - 1;

        while (j >= 0 && arr[j].id > key.id) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}

int binarySearch(Applicant arr[], int n, int id) {
    int low = 0;
    int high = n - 1;

    while (low <= high) {
        int mid = low + (high - low) / 2;

        if (arr[mid].id == id)
            return mid;
        else if (arr[mid].id < id)
            low = mid + 1;
        else
            high = mid - 1;
    }

    return -1;
}

int linearSearch(Applicant arr[], int n, int id) {
    for (int i = 0; i < n; i++) {
        if (arr[i].id == id)
            return i;
    }
    return -1;
}

void display(Applicant arr[], int n) {
    cout << endl;
    cout << left << setw(6) << "#" << setw(6) << "ID" << setw(18) << "Name"
         << setw(8) << "Skills" << setw(8) << "Test" << setw(8) << "Exp"
         << setw(9) << "English" << "Score" << endl;
    cout << "-----------------------------------------------------------------------" << endl;

    for (int i = 0; i < n; i++) {
        cout << left << setw(6) << i + 1 << setw(6) << arr[i].id << setw(18) << arr[i].name
             << setw(8) << arr[i].skills << setw(8) << arr[i].test << setw(8) << arr[i].experience
             << setw(9) << arr[i].english << arr[i].score << endl;
    }
    cout << endl;
}

void addSample(int id, string name, double skills, double test, double experience, double english) {
    Applicant a;
    a.id = id;
    a.name = name;
    a.skills = skills;
    a.test = test;
    a.experience = experience;
    a.english = english;
    a.score = calcScore(a);

    apps[total] = a;
    total++;
}

void loadSample() {
    addSample(101, "Ahmed Hassan", 85, 78, 4, 80);
    addSample(102, "Mona Adel", 92, 88, 6, 90);
    addSample(103, "Omar Khaled", 70, 65, 2, 75);
    addSample(104, "Sara Mahmoud", 88, 91, 5, 85);
    addSample(105, "Youssef Ali", 60, 72, 1, 70);
    addSample(106, "Nour Ibrahim", 95, 84, 8, 88);
    addSample(107, "Karim Mostafa", 78, 80, 3, 65);
    addSample(108, "Hana Tarek", 82, 95, 4, 92);
    addSample(109, "Mostafa Samir", 66, 58, 7, 60);
    addSample(110, "Laila Fathy", 90, 76, 5, 95);
}

void readScores(Applicant &a) {
    cout << "Technical Skills (0-100): ";
    cin >> a.skills;
    cout << "Test Score (0-100): ";
    cin >> a.test;
    cout << "Experience (years): ";
    cin >> a.experience;
    cout << "English Level (0-100): ";
    cin >> a.english;

    a.score = calcScore(a);
}

void addApplicant() {
    if (total == MAX) {
        cout << "List is full" << endl;
        return;
    }

    Applicant a;
    cout << "ID: ";
    cin >> a.id;

    if (binarySearch(apps, total, a.id) != -1) {
        cout << "This ID already exists" << endl;
        return;
    }

    cout << "Name: ";
    cin.ignore();
    getline(cin, a.name);
    readScores(a);

    apps[total] = a;
    total++;
    insertionSortById(apps, total);

    cout << "Applicant added. Final Score = " << a.score << endl;
}

void editApplicant() {
    int id;
    cout << "Enter ID to edit: ";
    cin >> id;

    int index = binarySearch(apps, total, id);
    if (index == -1) {
        cout << "Applicant not found" << endl;
        return;
    }

    cout << "Editing " << apps[index].name << endl;
    readScores(apps[index]);

    cout << "Applicant updated. New Final Score = " << apps[index].score << endl;
}

void deleteApplicant() {
    int id;
    cout << "Enter ID to delete: ";
    cin >> id;

    int index = binarySearch(apps, total, id);
    if (index == -1) {
        cout << "Applicant not found" << endl;
        return;
    }

    for (int i = index; i < total - 1; i++)
        apps[i] = apps[i + 1];
    total--;

    cout << "Applicant deleted" << endl;
}

void rankApplicants() {
    int choice;
    cout << "1. Merge Sort" << endl;
    cout << "2. Quick Sort" << endl;
    cout << "3. Insertion Sort" << endl;
    cout << "Choose algorithm: ";
    cin >> choice;

    for (int i = 0; i < total; i++)
        ranked[i] = apps[i];

    if (choice == 1)
        mergeSort(ranked, 0, total - 1);
    else if (choice == 2)
        quickSort(ranked, 0, total - 1);
    else
        insertionSort(ranked, total);

    cout << endl << "Ranking (highest score first):";
    display(ranked, total);
}

void searchApplicant() {
    int id;
    cout << "Enter ID to search: ";
    cin >> id;

    int index = binarySearch(apps, total, id);
    if (index == -1) {
        cout << "Applicant not found" << endl;
        return;
    }

    for (int i = 0; i < total; i++)
        ranked[i] = apps[i];
    mergeSort(ranked, 0, total - 1);

    int rank = 0;
    for (int i = 0; i < total; i++) {
        if (ranked[i].id == id)
            rank = i + 1;
    }

    Applicant a = apps[index];
    cout << endl;
    cout << "Found at index " << index << endl;
    cout << "Name: " << a.name << endl;
    cout << "Skills: " << a.skills << "  Test: " << a.test
         << "  Experience: " << a.experience << "  English: " << a.english << endl;
    cout << "Final Score: " << a.score << endl;
    cout << "Rank: " << rank << " of " << total << endl;
}

void fillRandom(int size) {
    for (int i = 0; i < size; i++) {
        testData[i].id = i + 1;
        testData[i].name = "Applicant";
        testData[i].skills = rand() % 101;
        testData[i].test = rand() % 101;
        testData[i].experience = rand() % 11;
        testData[i].english = rand() % 101;
        testData[i].score = calcScore(testData[i]);
    }
}

double timeSort(int type, int size) {
    for (int i = 0; i < size; i++)
        copyData[i] = testData[i];

    auto start = high_resolution_clock::now();

    if (type == 1)
        mergeSort(copyData, 0, size - 1);
    else if (type == 2)
        quickSort(copyData, 0, size - 1);
    else
        insertionSort(copyData, size);

    auto end = high_resolution_clock::now();
    return duration<double, milli>(end - start).count();
}

double timeSearch(int type, int size) {
    auto start = high_resolution_clock::now();

    for (int id = 1; id <= size; id++) {
        if (type == 1)
            linearSearch(testData, size, id);
        else
            binarySearch(testData, size, id);
    }

    auto end = high_resolution_clock::now();
    return duration<double, milli>(end - start).count();
}

void compareAlgorithms() {
    int sizes[3] = {1000, 5000, 10000};

    cout << endl << "Sorting time (ms)" << endl;
    cout << left << setw(10) << "Size" << setw(14) << "Merge" << setw(14) << "Quick" << "Insertion" << endl;
    cout << "-----------------------------------------------" << endl;

    for (int s = 0; s < 3; s++) {
        fillRandom(sizes[s]);
        cout << left << setw(10) << sizes[s]
             << setw(14) << timeSort(1, sizes[s])
             << setw(14) << timeSort(2, sizes[s])
             << timeSort(3, sizes[s]) << endl;
    }

    cout << endl << "Searching time for all IDs (ms)" << endl;
    cout << left << setw(10) << "Size" << setw(14) << "Linear" << "Binary" << endl;
    cout << "-----------------------------------------------" << endl;

    for (int s = 0; s < 3; s++) {
        fillRandom(sizes[s]);
        cout << left << setw(10) << sizes[s]
             << setw(14) << timeSearch(1, sizes[s])
             << timeSearch(2, sizes[s]) << endl;
    }

    cout << endl << "Time Complexity" << endl;
    cout << left << setw(16) << "Algorithm" << setw(12) << "Best" << setw(12) << "Average" << "Worst" << endl;
    cout << "-----------------------------------------------" << endl;
    cout << left << setw(16) << "Merge Sort" << setw(12) << "n log n" << setw(12) << "n log n" << "n log n" << endl;
    cout << left << setw(16) << "Quick Sort" << setw(12) << "n log n" << setw(12) << "n log n" << "n^2" << endl;
    cout << left << setw(16) << "Insertion Sort" << setw(12) << "n" << setw(12) << "n^2" << "n^2" << endl;
    cout << left << setw(16) << "Binary Search" << setw(12) << "1" << setw(12) << "log n" << "log n" << endl;
}

int main() {
    srand(time(0));
    cout << fixed << setprecision(1);
    loadSample();

    int choice;
    do {
        cout << endl;
        cout << "===== Smart Job Recruitment & Ranking System =====" << endl;
        cout << "1. Add Applicant" << endl;
        cout << "2. Edit Applicant" << endl;
        cout << "3. Delete Applicant" << endl;
        cout << "4. Show All Applicants" << endl;
        cout << "5. Rank Applicants" << endl;
        cout << "6. Search by ID" << endl;
        cout << "7. Compare Algorithms" << endl;
        cout << "0. Exit" << endl;
        cout << "Choice: ";
        cin >> choice;

        switch (choice) {
            case 1: addApplicant(); break;
            case 2: editApplicant(); break;
            case 3: deleteApplicant(); break;
            case 4: display(apps, total); break;
            case 5: rankApplicants(); break;
            case 6: searchApplicant(); break;
            case 7: compareAlgorithms(); break;
            case 0: cout << "Goodbye" << endl; break;
            default: cout << "Wrong choice" << endl;
        }
    } while (choice != 0);

    return 0;
}

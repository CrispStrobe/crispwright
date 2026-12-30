#include <algorithm>
#include <cstdio>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> words{"vector", "editor", "compiler", "algorithm", "editor", "language"};
    std::sort(words.begin(), words.end());
    words.erase(std::unique(words.begin(), words.end()), words.end());
    std::string line;
    for (const auto& word : words) line += word + ' ';
    std::puts(line.c_str());
    return static_cast<int>(words.size());
}

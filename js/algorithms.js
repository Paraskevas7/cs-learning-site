
var QZ={};
(function(){var a=[{"q": "Bubble sort on [6, 3, 8, 1]. What is the list after one full pass?", "c": ["[3, 6, 1, 8]", "[1, 3, 6, 8]", "[6, 3, 1, 8]"], "a": 0, "e": "Each neighbour pair is compared, and the largest value (8) reaches the end."}, {"q": "Which sort always takes O(n log n) time, even in the worst case?", "c": ["Bubble sort", "Insertion sort", "Merge sort"], "a": 2, "e": "Merge sort splits the list about log n times, and each level does n work."}, {"q": "Insertion sort is fastest when the list is:", "c": ["Reverse sorted", "Random", "Almost sorted already"], "a": 2, "e": "Insertion sort moves each value only a short distance when most of the list is already in order."}];a.title="Quiz: sorting";QZ["sorting"]=a;})();
(function(){var a=[{"q": "Binary search on a sorted list of 16 items needs at most how many comparisons?", "c": ["16", "8", "5"], "a": 2, "e": "The range halves each time: 16 → 8 → 4 → 2 → 1. That is at most 5 checks (log₂ 16 + 1)."}, {"q": "Which primes are up to 11?", "c": ["2, 3, 5, 7, 11", "2, 4, 6, 8, 10", "1, 3, 5, 7, 9, 11"], "a": 0, "e": "The sieve crosses out multiples of 2, 3, 5, and 7, which leaves 2, 3, 5, 7, and 11."}, {"q": "What is the usual way to find the middle of a sorted list in binary search?", "c": ["Check the first item", "Check the middle item", "Check every item"], "a": 1, "e": "Checking the middle halves the search, which is what makes binary search fast."}];a.title="Quiz: searching and primes";QZ["searching"]=a;})();
(function(){var a=[{"q": "On an unweighted grid, which search always finds the shortest path first?", "c": ["Depth-first search", "Breadth-first search", "Random search"], "a": 1, "e": "Breadth-first search explores each distance before the next, so the first arrival is the shortest."}, {"q": "Dijkstra's algorithm needs edge weights that are:", "c": ["Negative", "Zero or positive", "Equal to each other"], "a": 1, "e": "With negative edges, Dijkstra can give wrong answers. Bellman-Ford handles negative edges."}, {"q": "Topological sort works on:", "c": ["Undirected graphs", "Directed graphs with no cycles", "Any graph with cycles"], "a": 1, "e": "Topological order needs every edge to point forward, with no cycles."}];a.title="Quiz: graphs";QZ["graphs"]=a;})();
(function(){var a=[{"q": "Coins are 1, 3 and 4. What is the fewest coins needed to make 6?", "c": ["3", "2", "6"], "a": 1, "e": "3 + 3 uses two coins."}, {"q": "Kadane's algorithm on [-2, 1, -3, 4, -1, 2, 1]. What is the maximum subarray sum?", "c": ["4", "6", "7"], "a": 1, "e": "4, -1, 2, 1 adds to 6."}, {"q": "Activity selection is a greedy algorithm. What does it always pick next?", "c": ["The activity that starts earliest", "The shortest activity", "The activity that finishes earliest"], "a": 2, "e": "Choosing the earliest finish leaves the most room for the rest."}];a.title="Quiz: dynamic programming and greedy";QZ["dp"]=a;})();
(function(){var a=[{"q": "An algorithm checks every item once. What is its Big-O time?", "c": ["O(1)", "O(n)", "O(n²)"], "a": 1, "e": "One pass over n items is O(n)."}, {"q": "Which description fits O(1)?", "c": ["Time grows with the square of n", "Time stays the same whatever the input size", "Time doubles each time n increases by one"], "a": 1, "e": "O(1) means constant time, no matter how big the input is."}, {"q": "A map app finds the fastest route by treating roads as a:", "c": ["Stack", "Graph with travel times", "Hash table"], "a": 1, "e": "Roads become edges with weights, so a shortest-path algorithm can find the fastest route."}];a.title="Quiz: theory";QZ["theory"]=a;})();
window.QUIZZES=QZ;

window.THEORY = {"bubble":{"title":"Bubble sort","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Bubble sort is usually the first sorting algorithm people learn. It is easy to understand, but slow on big lists, because it can need about n × n comparisons. Its main use is teaching, and it stops early when a pass makes no swaps.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Bubble sort repeatedly walks along the list and swaps neighbours that are in the wrong order. After each full walk, the largest unsorted value has bubbled to the end.</p><ol><li>Start at the first position and compare it with the next value.</li><li>If the left value is bigger, swap the two.</li><li>Move one position right and repeat until the end of the unsorted part.</li><li>Shrink the unsorted part by one and start again, until nothing needs swapping.</li></ol><p class=\"ex\"><b>Example:</b> On [6, 3, 8, 1], the first pass gives [3, 6, 1, 8]. The 8 is already at the end.</p>"},"insertion":{"title":"Insertion sort","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Insertion sort works well on small lists and on lists that are already almost sorted. Many real libraries use it inside faster algorithms for small pieces of data.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Insertion sort builds a sorted part on the left, one value at a time, the way you sort playing cards in your hand.</p><ol><li>Treat the first value as already sorted.</li><li>Take the next value and remember it as the key.</li><li>Shift every bigger value in the sorted part one place to the right.</li><li>Put the key in the gap, then repeat for the next value.</li></ol><p class=\"ex\"><b>Example:</b> On [5, 2, 9, 1], after inserting 2 you get [2, 5, 9, 1]. After inserting 1 you get [1, 2, 5, 9].</p>"},"selection":{"title":"Selection sort","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Selection sort always makes the same number of comparisons, whatever the input. It makes very few swaps, which can matter when writing to memory is expensive.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Selection sort finds the smallest value in the unsorted part and swaps it into the next position at the front.</p><ol><li>Scan the unsorted part and remember the position of the smallest value.</li><li>Swap that value with the first value of the unsorted part.</li><li>The sorted part grows by one. Repeat on the rest of the list.</li></ol><p class=\"ex\"><b>Example:</b> On [5, 2, 9, 1, 6], the smallest value 1 swaps with 5, giving [1, 2, 9, 5, 6].</p>"},"merge":{"title":"Merge sort","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Merge sort is reliable: it always takes about n log n steps, even in the worst case. It needs extra memory for the merged lists, and it is often used for sorting data that does not fit in memory.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Merge sort splits the list in half again and again until each piece has one value, then joins the pieces back in order.</p><ol><li>Split the list into two halves.</li><li>Sort each half, by splitting it the same way.</li><li>Merge the two sorted halves by comparing the front values and taking the smaller one each time.</li><li>Keep merging until one sorted list remains.</li></ol><p class=\"ex\"><b>Example:</b> Merging [1, 6] and [2, 5] gives [1, 2, 5, 6]: compare 1 and 2, take 1; compare 6 and 2, take 2; and so on.</p>"},"quick":{"title":"Quick sort","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Quick sort is one of the fastest sorting methods in practice. Its speed depends on picking good pivots, so the worst case can be slow, but random pivots make that very unlikely.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Quick sort picks a pivot value, puts smaller values on its left and bigger values on its right, then sorts each side the same way.</p><ol><li>Pick a pivot, often the last value.</li><li>Walk through the list and move smaller values to the left of the pivot.</li><li>Put the pivot between the two groups, so it is in its final place.</li><li>Repeat on the left and right groups.</li></ol><p class=\"ex\"><b>Example:</b> With pivot 5 in [6, 3, 8, 1, 5], the values 3 and 1 move left of 5, and 6 and 8 move right.</p>"},"heapsort":{"title":"Heap sort","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Heap sort needs no extra memory and always takes about n log n steps. It is not stable, meaning equal values can change order, but it is a good choice when memory is tight.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Heap sort uses a max heap, a tree where every parent is bigger than its children, to take out the biggest value one at a time.</p><ol><li>Build a max heap from the list.</li><li>Swap the top (biggest) value with the last value of the heap.</li><li>Shrink the heap by one, so the biggest value is now in its final place.</li><li>Fix the heap again and repeat until it is empty.</li></ol><p class=\"ex\"><b>Example:</b> The heap [9, 7, 8, 3, 5] has 9 on top. Swapping 9 to the end leaves the heap [5, 7, 8, 3] to fix.</p>"},"radix":{"title":"Radix sort","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Radix sort is fast for numbers and words with a fixed length. It does not compare values, so it can beat comparison sorts when there are many numbers with few digits.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Radix sort sorts numbers one digit at a time, starting from the last digit, using buckets for digits 0 to 9. It never compares two numbers directly.</p><ol><li>Look at the last digit of every number.</li><li>Put each number into the bucket for that digit, keeping their order.</li><li>Collect the buckets in order from 0 to 9.</li><li>Repeat for the next digit to the left, until every digit has been used.</li></ol><p class=\"ex\"><b>Example:</b> Sorting [170, 45, 75, 90] by the last digit, then the tens digit, then the hundreds digit, gives [45, 75, 90, 170].</p>"},"binary":{"title":"Binary search","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Binary search is one of the most important ideas in computing. It only works on sorted data, but for a list of a million items it needs at most about 20 checks.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Binary search finds a value in a sorted list by checking the middle, then throwing away the half that cannot contain it. The range halves at each step.</p><ol><li>Set the search range to the whole list.</li><li>Check the middle value.</li><li>If it equals the target, stop. If the target is smaller, search the left half. If bigger, search the right half.</li><li>Repeat until the target is found or the range is empty.</li></ol><p class=\"ex\"><b>Example:</b> Searching 13 in [1, 3, 5, 7, 9, 11, 13, 15, 17]: the middle is 9, so search right. The next middle is 13, found in two checks.</p>"},"sieve":{"title":"Sieve of Eratosthenes","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">The sieve is an old and very efficient way to find primes. It is used in number theory and in cryptography exercises, because checking every number separately is much slower.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">The sieve of Eratosthenes finds all primes up to a limit by crossing out multiples, starting from the first prime.</p><ol><li>List all numbers from 2 to the limit.</li><li>Take the first number not crossed out. It is prime.</li><li>Cross out all of its multiples.</li><li>Repeat with the next number not crossed out, until you pass the square root of the limit.</li></ol><p class=\"ex\"><b>Example:</b> Up to 11, crossing out multiples of 2 and 3 leaves 2, 3, 5, 7 and 11.</p>"},"bfs":{"title":"Breadth-first search","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Breadth-first search is used to find the shortest route in unweighted maps, to test whether two people are connected in a social network, and to check every reachable place in a game world.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Breadth-first search explores a graph layer by layer, using a queue. It checks every node at distance 1 before any node at distance 2, so the first time it reaches the goal, the path is the shortest.</p><ol><li>Put the start node in a queue and mark it as visited.</li><li>Take the front node out of the queue.</li><li>Add each unvisited neighbour to the back of the queue and mark it visited.</li><li>Repeat until the goal is taken out of the queue, then follow the stored parents back to the start.</li></ol><p class=\"ex\"><b>Example:</b> On a grid, BFS reaches every cell one step away, then two steps away, so the path it finds to the exit is the fewest steps.</p>"},"dfs":{"title":"Depth-first search","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Depth-first search is used to explore mazes, to check whether a graph has a cycle, and to order tasks in a project. It is also the basis of many other graph algorithms.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Depth-first search goes as far as it can along one path, then backtracks and tries the next branch. It uses a stack, or recursion.</p><ol><li>Put the start node on a stack and mark it visited.</li><li>Pop the top node.</li><li>Push its unvisited neighbours and mark them visited.</li><li>Repeat. When a node has no new neighbours, the search backtracks to the last branch.</li></ol><p class=\"ex\"><b>Example:</b> DFS on a maze follows one corridor to its end before trying the next one, so the path it finds is not always the shortest.</p>"},"dijkstra":{"title":"Dijkstra","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Dijkstra's algorithm is the basis of most navigation and routing systems, for road maps and computer networks. It needs every edge weight to be zero or positive.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Dijkstra's algorithm finds the shortest distance from a start node to every other node. It always works on the closest node it has not finished yet.</p><ol><li>Set the start distance to 0 and every other distance to infinity.</li><li>Pick the unfinished node with the smallest distance.</li><li>For each neighbour, check whether going through this node is shorter, and update it if so.</li><li>Mark the node as finished and repeat until all nodes are finished.</li></ol><p class=\"ex\"><b>Example:</b> If A to B costs 4 and A to C costs 1, then reaching C first lets Dijkstra check whether C to B is shorter than 4.</p>"},"bellman":{"title":"Bellman-Ford","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Bellman-Ford is slower than Dijkstra, but it works with negative edges. It is used in routing protocols, where costs can change and loops must be detected.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Bellman-Ford finds shortest paths even when some edges have negative weights. It checks every edge many times, and it can detect a negative cycle.</p><ol><li>Set the start distance to 0 and all others to infinity.</li><li>Go through every edge, and relax it: if going through it is shorter, update the distance.</li><li>Repeat this V minus 1 times, where V is the number of nodes.</li><li>Check every edge once more. If any distance still improves, there is a negative cycle.</li></ol><p class=\"ex\"><b>Example:</b> A negative edge can make a longer route cheaper than a direct one, which Dijkstra cannot handle.</p>"},"floyd":{"title":"Floyd-Warshall","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Floyd-Warshall gives the shortest path between every pair of nodes in one run. It is simple to write, and useful when the graph is small and you need all the distances.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Floyd-Warshall finds the shortest path between every pair of nodes. It tries each node as a stepping stone between every pair.</p><ol><li>Start with a table of direct edge costs, and infinity where there is no edge.</li><li>For each node k, check every pair (i, j): is going i to k to j shorter than i to j?</li><li>Update the table when it is shorter.</li><li>After all nodes have been tried, the table holds every shortest distance.</li></ol><p class=\"ex\"><b>Example:</b> With a table of 4 nodes, the algorithm makes 4 passes over all 16 pairs.</p>"},"kruskal":{"title":"Kruskal","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Kruskal's algorithm is used to design cheap networks, such as electricity grids, roads and cable networks, where you want to connect every place for the least total cost.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Kruskal's algorithm builds a minimum spanning tree, the cheapest set of edges that connects all nodes without a cycle.</p><ol><li>Sort all edges from cheapest to most expensive.</li><li>Take the next edge.</li><li>If it joins two groups that are not yet connected, keep it. If it would make a cycle, skip it.</li><li>Stop when every node is connected.</li></ol><p class=\"ex\"><b>Example:</b> Union-find is used to check quickly whether two nodes are already in the same group.</p>"},"prim":{"title":"Prim","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Prim's algorithm builds the same kind of tree as Kruskal's, but it grows from one place. It is a good choice when the graph is dense, meaning it has many edges.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Prim's algorithm grows a minimum spanning tree from one node, always adding the cheapest edge that reaches a new node.</p><ol><li>Start from any node, and put it in the tree.</li><li>Look at all edges that leave the tree.</li><li>Add the cheapest one that reaches a node outside the tree.</li><li>Repeat until every node is in the tree.</li></ol><p class=\"ex\"><b>Example:</b> Starting from A, Prim adds the cheapest edge out of A, then the cheapest edge out of the bigger tree, and so on.</p>"},"topo":{"title":"Topological sort","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Topological sort is used for build systems and package managers, which must compile files in the right order, and for planning courses where some subjects are prerequisites.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Topological sort orders the tasks of a directed graph so every task comes after the tasks it depends on. It only works if there are no cycles.</p><ol><li>Count how many prerequisites each node has.</li><li>Put every node with no prerequisites into a queue.</li><li>Take a node from the queue, add it to the order, and remove its outgoing edges.</li><li>When a node has no prerequisites left, add it to the queue. If nodes are left over, there is a cycle.</li></ol><p class=\"ex\"><b>Example:</b> For tasks A to B and B to C, the order is A, B, C.</p>"},"kosaraju":{"title":"Kosaraju","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Kosaraju's algorithm helps analyse how a network is connected. It is used in compilers, in social network analysis and in finding groups in directed data.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Kosaraju's algorithm finds the strongly connected components of a directed graph. A component is a group where every node can reach every other node.</p><ol><li>Run depth-first search on the graph and record the order nodes finish.</li><li>Reverse all the edges.</li><li>Run depth-first search again, starting from the node that finished last.</li><li>Each search from one start finds one component.</li></ol><p class=\"ex\"><b>Example:</b> Two nodes that point at each other, with no other links, form one component.</p>"},"pagerank":{"title":"PageRank","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">PageRank was the idea that helped Google rank web pages. The same method is used for ranking any linked data, such as citations between papers or recommendation links.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">PageRank measures how important each page is, based on which pages link to it. A link from an important page is worth more.</p><ol><li>Give every page the same starting rank.</li><li>Each page shares its rank equally among the pages it links to.</li><li>Add up the rank each page receives.</li><li>Repeat until the ranks stop changing much.</li></ol><p class=\"ex\"><b>Example:</b> A page linked to by many important pages ends up with a high rank.</p>"},"astar":{"title":"A* pathfinding","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">A* is used in video games and robotics to move characters or robots quickly towards a goal. The quality of the estimate decides how much work A* can save.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">A* finds the shortest path like Dijkstra, but it adds an estimate of the distance left to the goal, so it looks at fewer nodes.</p><ol><li>Score each node as cost so far plus estimated cost to the goal.</li><li>Always expand the node with the lowest score.</li><li>Update neighbours when a cheaper route is found.</li><li>Stop when the goal is reached.</li></ol><p class=\"ex\"><b>Example:</b> On a map, the straight-line distance to the goal is a good estimate, because a road can never be shorter than the straight line.</p>"},"fib":{"title":"Fibonacci with memory","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Fibonacci numbers appear in nature and in many puzzles. The memory trick here is the basis of dynamic programming, a method that appears in many interview and competition problems.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Dynamic programming with memory: store each answer the first time you calculate it, so later you look it up instead of recalculating.</p><ol><li>Write the recursive rule: fib(n) = fib(n - 1) + fib(n - 2).</li><li>Keep a table of answers already found.</li><li>Before calculating, check the table. If the answer is there, return it.</li><li>Otherwise calculate it, store it in the table, and return it.</li></ol><p class=\"ex\"><b>Example:</b> fib(6) needs fib(5) and fib(4), but fib(4) is only calculated once and then reused.</p>"},"knap":{"title":"Knapsack","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">The knapsack problem appears in budgeting, cargo loading and resource allocation. Its dynamic programming solution is one of the classic examples of trading memory for speed.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Knapsack picks items to get the most value without going over a weight limit. For each capacity, it stores the best value found so far.</p><ol><li>Make a table with a row for each item and a column for each capacity.</li><li>For each cell, choose the better of: skip the item, or take it and add its value to the best value for the leftover capacity.</li><li>Fill the table row by row.</li><li>The bottom-right cell is the best value.</li></ol><p class=\"ex\"><b>Example:</b> With capacity 4 and items of weight 2 (value 3) and weight 3 (value 4), taking both needs 5, which is too heavy, so the best is 4.</p>"},"coin":{"title":"Coin change","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Coin change is a classic problem for cash registers and for designing currency systems. It shows how a greedy idea can fail, and dynamic programming gives the right answer.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Coin change finds the fewest coins that make an amount. For each amount, it uses the best answers for smaller amounts.</p><ol><li>Set the answer for 0 to 0 coins.</li><li>For each amount from 1 up to the target, try every coin that fits.</li><li>The answer is one more than the best answer for the amount left after that coin.</li><li>Keep the smallest answer found.</li></ol><p class=\"ex\"><b>Example:</b> For 6 with coins 1, 3 and 4, the answer is 2 coins, 3 plus 3.</p>"},"lcs":{"title":"Longest common subsequence","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">The longest common subsequence is used in tools that compare files, such as version control systems and the diff command, and in comparing DNA sequences in biology.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Longest common subsequence finds the longest sequence of letters that appears in both words, in the same order, not necessarily next to each other.</p><ol><li>Make a table with one row for each letter of word one and one column for each letter of word two.</li><li>If the letters match, add 1 to the value diagonally up and left.</li><li>If they do not match, take the bigger value from above or from the left.</li><li>The bottom-right cell holds the answer.</li></ol><p class=\"ex\"><b>Example:</b> For ABCD and ACDB, the longest common subsequence is ACD, with length 3.</p>"},"edit":{"title":"Edit distance","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Edit distance is used in spell checkers, to suggest corrections, and in search engines, to match misspelled queries. It is also used to compare DNA sequences.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Edit distance counts the fewest insertions, deletions and replacements that turn one word into another.</p><ol><li>Make a table with the prefixes of both words along its edges.</li><li>If the letters match, copy the diagonal value.</li><li>If they do not match, take the smallest of: the cell above, the cell to the left, or the diagonal, plus 1.</li><li>The bottom-right cell is the edit distance.</li></ol><p class=\"ex\"><b>Example:</b> CAT becomes CUT with one replacement, so the edit distance is 1.</p>"},"kadane":{"title":"Kadane's algorithm","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Kadane's algorithm is used in finance, for finding the best period to buy and sell, and in data analysis, to find the strongest stretch of a signal.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Kadane's algorithm finds the maximum sum of a contiguous part of a list in one pass, by keeping the best sum that ends at each position.</p><ol><li>Set the running sum and the best sum to the first value.</li><li>For each next value, either extend the running sum or start again from this value, whichever is bigger.</li><li>Update the best sum if the running sum is bigger.</li><li>The best sum at the end is the answer.</li></ol><p class=\"ex\"><b>Example:</b> On [-2, 1, -3, 4, -1, 2, 1], the best part is 4, -1, 2, 1, with sum 6.</p>"},"activity":{"title":"Activity selection","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Activity selection is used to schedule rooms, machines or meetings. The greedy choice of earliest finish time is one of the rare cases where greedy is provably the best method.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Activity selection picks the most activities that do not overlap, by always choosing the one that finishes earliest.</p><ol><li>Sort the activities by finish time.</li><li>Take the first activity.</li><li>Take the next activity whose start is at or after the finish of the last one you took.</li><li>Repeat until the list ends.</li></ol><p class=\"ex\"><b>Example:</b> From A (1 to 4), B (3 to 5), C (0 to 6), D (5 to 7), E (8 to 9), F (5 to 9), the choice is A, D and E.</p>"},"huffman":{"title":"Huffman coding","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Huffman coding is used inside many file formats, such as JPEG and ZIP, to shrink data without losing any information. It is a clear example of a greedy algorithm that works.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Huffman coding builds a tree that gives frequent letters short codes and rare letters long codes, so the text takes fewer bits.</p><ol><li>Count how often each letter appears.</li><li>Take the two least frequent items and join them under a new node.</li><li>Add the new node back, with the sum of their counts.</li><li>Repeat until one tree is left. Left means 0 and right means 1.</li></ol><p class=\"ex\"><b>Example:</b> In AAAB, A gets a short code because it is frequent, and B gets a longer one.</p>"},"bigo":{"title":"Big-O notation","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Big-O helps you compare algorithms without running them on a computer. It is used in every technical job interview, and it tells you whether a program will still be fast when the data grows.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Big-O describes how the work of an algorithm grows as the input grows, ignoring constant factors. It tells you what happens with very large inputs.</p><ol><li>O(1): the same work no matter the size, like reading the first item.</li><li>O(n): one step per item, like checking every item once.</li><li>O(n log n): splitting in half and doing work on each level, like merge sort.</li><li>O(n²): a loop inside a loop, like comparing every pair.</li></ol><p class=\"ex\"><b>Example:</b> A list of 1 million items takes about 1 million steps for O(n), but about a trillion steps for O(n²).</p>"},"gps":{"title":"How GPS finds routes","html":"<h3 class=\"theory-h\">Background</h3><p class=\"idea\">Navigation apps must find routes among millions of roads in well under a second. They combine shortest-path algorithms with special data structures and traffic updates.</p><h3 class=\"theory-h\">How it works, step by step</h3><p class=\"idea\">Map apps treat roads as a graph: intersections are nodes, roads are edges, and each road has a travel time as its weight. Finding the fastest route is then a shortest-path problem.</p><ol><li>Build the graph from the map, with travel times as weights.</li><li>Run a shortest-path search such as Dijkstra or A*, starting at your position.</li><li>Stop when the destination is reached and follow the stored parents back.</li><li>Show the route, and update it when traffic changes the weights.</li></ol><p class=\"ex\"><b>Example:</b> A route through a quiet street may be shorter in time than a main road with heavy traffic.</p>"}};


(function () {
  // Block copy, cut, drag and text selection (a deterrent, not real protection).
  // Copying is allowed only inside worked examples (.ex), where a Copy button is added.
  var allowCopy = false;
  function inEx(n) { var el = n && (n.nodeType === 3 ? n.parentNode : n); return !!(el && el.closest && el.closest('.ex')); }
  document.addEventListener('copy', function (e) {
    if (allowCopy) return;
    var sel = window.getSelection();
    if (inEx(sel && sel.anchorNode) || inEx(e.target)) return;
    e.preventDefault();
  });
  ['cut','dragstart'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (ev === 'dragstart' && inEx(e.target)) return; e.preventDefault(); }); });
  document.addEventListener('selectstart', function (e) { if (inEx(e.target)) return; e.preventDefault(); });
  function copyText(text, btn) {
    function done(ok) { btn.textContent = ok ? 'Copied' : 'Copy failed'; setTimeout(function () { btn.textContent = 'Copy example'; }, 1600); }
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); allowCopy = true; var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) {}
      allowCopy = false; ta.remove(); done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    else fallback();
  }
  function addExampleCopy(root) {
    (root || document).querySelectorAll('.ex:not([data-cp])').forEach(function (ex) {
      ex.setAttribute('data-cp', '1');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ex-copy'; b.textContent = 'Copy example'; b.setAttribute('aria-label', 'Copy this example');
      b.addEventListener('click', function () {
        var c = ex.cloneNode(true); c.querySelectorAll('.ex-copy').forEach(function (n) { n.remove(); });
        copyText(c.textContent.replace(/\s+/g, ' ').trim(), b);
      });
      ex.appendChild(b);
    });
  }
  addExampleCopy();
  new MutationObserver(function () { addExampleCopy(); }).observe(document.body, { childList: true, subtree: true });

  // Sound: short tones made with the Web Audio API, no files needed.
  var MKEY = 'cslearn-mute';
  var muted = false; try { muted = localStorage.getItem(MKEY) === '1'; } catch (e) {}
  var ctx = null;
  function tone(freq, dur, type) {
    if (muted) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur + 0.02);
    } catch (e) {}
  }
  window.__sfx = null;
  var sfx = { tick: function () { tone(520, 0.08, 'triangle'); }, swap: function () { tone(330, 0.12, 'square'); }, done: function () { tone(660, 0.1); setTimeout(function () { tone(880, 0.15); }, 110); }, pop: function () { tone(440, 0.09, 'triangle'); } };

  window.__sfx = sfx;
  // Mute button in the header
  var header = document.querySelector('header.site');
  var mb = document.createElement('button');
  mb.className = 'mute'; mb.setAttribute('aria-label', 'Sound on or off');
  function paintMute() { mb.textContent = muted ? 'Sound off' : 'Sound on'; }
  mb.addEventListener('click', function () { muted = !muted; try { localStorage.setItem(MKEY, muted ? '1' : '0'); } catch (e) {} paintMute(); if (!muted) sfx.pop(); });
  paintMute();
  if (header) header.appendChild(mb);


  // Pop-ups use the browser's own dialog, so they open on the screen in view on phones and computers.
  var guideOv = document.createElement('dialog');
  guideOv.className = 'guide-overlay';
  guideOv.innerHTML = '<div class="guide-box"><button class="guide-x" type="button" aria-label="Close">✕</button><div class="guide-body"></div><div class="guide-foot"><button class="btn" type="button" data-close-theory>Close</button></div></div>';
  document.body.appendChild(guideOv);
  function showGuide() { if (guideOv.showModal) guideOv.showModal(); else guideOv.setAttribute('open', ''); guideOv.scrollTop = 0; var gb = guideOv.querySelector('.guide-body'); if (gb) gb.scrollTop = 0; }
  function closeGuide() { if (guideOv.close) guideOv.close(); else guideOv.removeAttribute('open'); }
  function openGuide(id) {
    var g = (window.GUIDES || {})[id]; if (!g) return;
    var h = '<h2>' + g.title + '</h2><p class="sub">Language: ' + g.lang + ' · Time: ' + g.time + '</p><p>' + g.idea + '</p>';
    h += '<h3>What you need</h3><ul>' + g.needs.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    h += '<h3>How to build it</h3><ol>' + g.steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>';
    h += '<h3>Finish it</h3><p>' + g.finish + '</p>';
        guideOv.querySelector('.guide-body').innerHTML = h;
    showGuide();
  }
  document.querySelectorAll('[data-proj]').forEach(function (el) { el.addEventListener('click', function () { openGuide(el.getAttribute('data-proj')); }); });
  document.querySelectorAll('[data-theory]').forEach(function (el) {
    el.addEventListener('click', function () {
      var t = (window.THEORY || {})[el.getAttribute('data-theory')]; if (!t) return;
      guideOv.querySelector('.guide-body').innerHTML = '<h2>' + t.title + '</h2>' + t.html + '';
      showGuide();
    });
  });
  guideOv.addEventListener('click', function (e) {
    if (e.target === guideOv || e.target.closest('.guide-x') || e.target.closest('[data-close-theory]')) closeGuide();
  });

  // Popup used by quizzes
  var overlay = document.createElement('div');
  overlay.className = 'popup-overlay';
  overlay.innerHTML = '<div class="popup" role="dialog" aria-modal="true"><h3 class="popup-title"></h3><p class="popup-text"></p><button class="btn popup-close">Continue</button></div>';
  document.body.appendChild(overlay);
  var popupAfter = null;
  function showPopup(ok, text, after) {
    popupAfter = after || null;
    var t = overlay.querySelector('.popup-title'); t.textContent = ok ? 'Correct!' : 'Not quite'; t.style.color = ok ? 'var(--teal)' : 'var(--coral)';
    overlay.querySelector('.popup-text').textContent = text;
    overlay.classList.add('show');
    (ok ? sfx.done : sfx.swap)();
  }
  function hidePopup() { overlay.classList.remove('show'); var cb = popupAfter; popupAfter = null; if (cb) cb(); }
  overlay.addEventListener('click', function (e) { if (e.target === overlay || e.target.closest('.popup-close')) hidePopup(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hidePopup(); });

  // Quizzes: 3 questions each, previous/next, score as a percentage, reset
  var QUIZZES = window.QUIZZES || {};
  document.querySelectorAll('[data-quiz]').forEach(function (box) {
    var set = QUIZZES[box.getAttribute('data-quiz')];
    if (!set) return;
    var i = 0, answers = set.map(function () { return null; });
    function render() {
      var q = set[i], ans = answers[i];
      var html = '<h3>' + set.title + '</h3><div class="qprog">Question ' + (i + 1) + ' of ' + set.length + '</div>';
      html += '<p class="q">' + q.q + '</p><div class="choices">';
      q.c.forEach(function (c, k) {
        var cls = 'choice';
        if (ans !== null) { if (k === q.a) cls += ' right'; else if (k === ans && ans !== q.a) cls += ' wrong'; }
        html += '<button class="' + cls + '" data-k="' + k + '"' + (ans !== null ? ' disabled' : '') + '>' + c + '</button>';
      });
      html += '</div><div class="qnav">';
      html += '<button class="btn back" data-prev' + (i === 0 ? ' disabled' : '') + '><span class="arrow">←</span> Back</button>';
      var answered = answers.filter(function (a) { return a !== null; }).length;
      var correct = answers.filter(function (a, idx) { return a !== null && a === set[idx].a; }).length;
      html += '<span class="score">Score: ' + (answered ? (Math.round(correct / answered * 1000) / 10).toFixed(1).replace('.', ',') : '0') + '%</span>';
      html += '<button class="btn next" data-next' + (i === set.length - 1 ? ' disabled' : '') + '>Next <span class="arrow">→</span></button></div>';
      html += '<div style="margin-top:12px"><button class="btn reset" data-reset>Reset quiz</button></div>';
      if (answers.every(function (a) { return a !== null; })) {
        var pct = (Math.round(correct / set.length * 1000) / 10).toFixed(1).replace('.', ',');
        html += '<p class="note" style="margin-top:14px">Finished: ' + correct + ' out of ' + set.length + ' right, <b>' + pct + '%</b>.</p>';
      }
      box.innerHTML = html;
      box.querySelectorAll('.choice').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = +b.getAttribute('data-k');
          answers[i] = k;
          var ok = k === q.a;
          render();
          showPopup(ok, q.e, function () { if (i < set.length - 1) { i++; render(); } });
        });
      });
      var pv = box.querySelector('[data-prev]'); if (pv) pv.addEventListener('click', function () { if (i > 0) { i--; render(); } });
      var nx = box.querySelector('[data-next]'); if (nx) nx.addEventListener('click', function () { if (i < set.length - 1) { i++; render(); } });
      var rs = box.querySelector('[data-reset]'); if (rs) rs.addEventListener('click', function () { answers = set.map(function () { return null; }); i = 0; render(); });
    }
    render();
  });

  // Player: play / pause / step / reset for frame-based visualizers
  function player(root, frames, draw, emptyText) {
    var status = root.querySelector('.status'), timer = null, k = 0;
    function stop() { if (timer) clearInterval(timer); timer = null; var b = root.querySelector('[data-play]'); if (b) b.textContent = '▶ Play'; }
    function show(idx) { var f = frames[idx]; draw(f); if (status) status.textContent = f.text; if (f.sound) sfx[f.sound](); }
    root.querySelector('[data-play]').addEventListener('click', function () {
      if (timer) { stop(); return; }
      if (k >= frames.length) k = 0;
      this.textContent = '⏸ Pause';
      timer = setInterval(function () { if (k >= frames.length) { stop(); return; } show(k); k++; if (k >= frames.length) stop(); }, 650);
    });
    root.querySelector('[data-step]').addEventListener('click', function () { stop(); if (k < frames.length) { show(k); k++; } else if (status) status.textContent = 'Finished. Press reset to go again.'; });
    root.querySelector('[data-reset]').addEventListener('click', function () { stop(); k = 1; draw(frames[0] || { cells: [] }); if (status) status.textContent = emptyText; });
    draw(frames[0]); k = 1; if (status) status.textContent = emptyText;
    return { setFrames: function (f) { frames = f; k = 0; } };
  }

  // Frames for the sorting visualizer
  function sortFrames(kind, start) {
    var a = start.slice(), out = [];
    function snap(hi, text, sound, sorted) { out.push({ a: a.slice(), hi: hi || [], text: text, sound: sound, sorted: !!sorted }); }
    snap([], 'Start: ' + a.join(', '));
    if (kind === 'bubble') {
      for (var i = 0; i < a.length; i++) for (var j = 0; j < a.length - i - 1; j++) {
        snap([j, j + 1], 'Compare ' + a[j] + ' and ' + a[j + 1], 'tick');
        if (a[j] > a[j + 1]) { var t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; snap([j, j + 1], 'Swap ' + a[j + 1] + ' and ' + a[j], 'swap'); }
      }
    } else if (kind === 'insertion') {
      for (var x = 1; x < a.length; x++) {
        var key = a[x], y = x - 1;
        snap([x], 'Take ' + key + ' out to insert it', 'tick');
        while (y >= 0 && a[y] > key) { a[y + 1] = a[y]; y--; snap([y + 1], 'Shift ' + a[y + 2] + ' right', 'swap'); }
        a[y + 1] = key; snap([y + 1], 'Place ' + key + ' here', 'tick');
      }
    } else {
      for (var p = 0; p < a.length; p++) {
        var m = p;
        for (var q = p + 1; q < a.length; q++) { snap([m, q], 'Is ' + a[q] + ' smaller than ' + a[m] + '?', 'tick'); if (a[q] < a[m]) m = q; }
        if (m !== p) { var tt = a[p]; a[p] = a[m]; a[m] = tt; snap([p, m], 'Swap into place', 'swap'); }
      }
    }
    snap([], 'Sorted: ' + a.join(', '), 'done', true);
    return out;
  }

  // Sorting visualizer: bubble, insertion, selection.
  var SORT_START = [6, 3, 8, 1, 5, 2, 7];
  document.querySelectorAll('[data-sort]').forEach(function (root) {
    var bars = root.querySelector('.bars'), sel = root.querySelector('select');
    var start = SORT_START;
    var frames = [], kind = sel ? sel.value : 'bubble';
    function build() { frames = sortFrames(kind, start); if (p) p.setFrames(frames); }
    function draw(f) {
      bars.innerHTML = '';
      var max = Math.max.apply(null, start);
      f.a.forEach(function (v, idx) {
        var col = document.createElement('div'); col.className = 'col';
        var l = document.createElement('div'); l.className = 'lbl'; l.textContent = v;
        var b = document.createElement('div'); b.className = 'bar' + (f.hi.indexOf(idx) > -1 ? ' hi' : '') + (f.sorted ? ' ok' : '');
        b.style.height = (v / max * 100) + '%';
        if (!f.sorted && f.hi.indexOf(idx) < 0) b.style.background = 'hsl(' + (250 - v * 26) + ',90%,65%)';
        col.appendChild(l); col.appendChild(b); bars.appendChild(col);
      });
    }
    build();
    var p = player(root, frames, draw, 'Press play or step through one change at a time.');
    if (sel) sel.addEventListener('change', function () { kind = sel.value; build(); root.querySelector('[data-reset]').click(); });
  });

  // Grid visualizer: breadth-first and depth-first search on a 7 x 7 maze.
  var GRID = ['S.#....', '.##.##.', '...#...', '##...#.', '...#.#.', '.#.....', '...#..E'];
  function gridFrames(grid, kind) {
    var R = grid.length, C = grid[0].length, out = [], parent = {}, seen = {'0,0': true}, found = null;
    var open = [[0, 0]];
    function push(r, c, type, text, sound) { out.push({ r: r, c: c, type: type, text: text, sound: sound }); }
    push(0, 0, 'front', 'Start at S', 'tick');
    while (open.length) {
      var cur = kind === 'bfs' ? open.shift() : open.pop();
      push(cur[0], cur[1], 'front', 'Visiting (' + cur[0] + ',' + cur[1] + ')', 'tick');
      if (grid[cur[0]][cur[1]] === 'E') { found = cur; break; }
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (d) {
        var nr = cur[0] + d[0], nc = cur[1] + d[1], key = nr + ',' + nc;
        if (nr < 0 || nc < 0 || nr >= R || nc >= C || grid[nr][nc] === '#' || seen[key]) return;
        seen[key] = true; parent[key] = cur; open.push([nr, nc]);
        push(nr, nc, 'seen', 'Found neighbour (' + nr + ',' + nc + ')', null);
      });
    }
    if (found) { var p = found, path = []; while (p) { path.push(p); p = parent[p[0] + ',' + p[1]]; } path.reverse(); path.forEach(function (q) { push(q[0], q[1], 'path', kind === 'bfs' ? 'Shortest path cell' : 'Path cell', 'done'); }); push(-1, -1, 'none', (kind === 'bfs' ? 'Shortest path found: ' : 'Path found (depth-first, not always shortest): ') + (path.length - 1) + ' steps', 'done'); }
    else push(-1, -1, 'none', 'No path found', null);
    return { frames: out, R: R, C: C };
  }
  document.querySelectorAll('[data-bfs]').forEach(function (root) {
    var host = root.querySelector('.grid-viz'), sel = root.querySelector('select');
    var grid = GRID, kind = 'bfs', data;
    function build() {
      data = gridFrames(grid, kind);
      if (p) p.setFrames(data.frames);
      host.innerHTML = ''; host.style.gridTemplateColumns = 'repeat(' + data.C + ', 1fr)'; host.cells = [];
      for (var r = 0; r < data.R; r++) for (var c = 0; c < data.C; c++) {
        var d = document.createElement('div'); d.className = 'cell';
        if (grid[r][c] === '#') d.classList.add('wall');
        if (grid[r][c] === 'S') { d.classList.add('start'); d.textContent = 'S'; }
        if (grid[r][c] === 'E') { d.classList.add('goal'); d.textContent = 'E'; }
        host.appendChild(d); host.cells.push(d);
      }
    }
    function draw(f) {
      if (!host.cells) return;
      host.cells.forEach(function (d) { d.classList.remove('front'); });
      if (f.r < 0) return;
      var el = host.cells[f.r * data.C + f.c];
      if (f.type === 'front') el.classList.add('front');
      if (f.type === 'seen' && !el.classList.contains('start') && !el.classList.contains('goal')) el.classList.add('seen');
      if (f.type === 'path' && !el.classList.contains('start') && !el.classList.contains('goal')) el.classList.add('path');
    }
    build();
    var p = player(root, data.frames, draw, 'Press play or step. BFS explores layer by layer; DFS goes deep first.');
    if (sel) sel.addEventListener('change', function () { kind = sel.value; build(); root.querySelector('[data-reset]').click(); });
  });

  // Binary search visualizer: find 13 in a sorted list.
  var BIN_EX = {arr: [1, 3, 5, 7, 9, 11, 13, 15, 17], target: 13};
  document.querySelectorAll('[data-bin]').forEach(function (root) {
    var host = root.querySelector('.row'), titleEl = root.querySelector('[data-title]');
    var ex = BIN_EX, frames = [];
    function build() {
      frames = [];
      var arr = ex.arr, target = ex.target, lo = 0, hi = arr.length - 1;
      titleEl.textContent = 'Searching for ' + target + ' in [' + arr.join(', ') + ']';
      frames.push({ lo: 0, hi: arr.length - 1, mid: -1, text: 'Searching for ' + target + ' in a sorted list', sound: null });
      while (lo <= hi) {
        var mid = Math.floor((lo + hi) / 2);
        frames.push({ lo: lo, hi: hi, mid: mid, text: 'Middle is ' + arr[mid] + (arr[mid] === target ? ' — found it!' : arr[mid] < target ? ' — too small, search right' : ' — too big, search left'), sound: arr[mid] === target ? 'done' : 'tick' });
        if (arr[mid] === target) break;
        if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;
      }
    }
    // In-range box colour: hsl(h, 80%, L) with L as high as possible (max 65%) while text still reaches WCAG 4.5:1.
    // Text is dark or white, whichever contrasts more.
    function boxShade(h) {
      var sat = 0.8;
      function lin(v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
      var Ldark = 0.2126 * lin(12 / 255) + 0.7152 * lin(17 / 255) + 0.0722 * lin(24 / 255);
      for (var l = 0.65; l > 0.2; l -= 0.01) {
        var c = (1 - Math.abs(2 * l - 1)) * sat, hp = (h % 360) / 60, x = c * (1 - Math.abs(hp % 2 - 1)), r = 0, g = 0, b = 0;
        if (hp < 1) { r = c; g = x; } else if (hp < 2) { r = x; g = c; } else if (hp < 3) { g = c; b = x; } else if (hp < 4) { g = x; b = c; } else if (hp < 5) { r = x; b = c; } else { r = c; b = x; }
        var m = l - c / 2;
        var L = 0.2126 * lin(r + m) + 0.7152 * lin(g + m) + 0.0722 * lin(b + m);
        var dark = (L + 0.05) / (Ldark + 0.05), white = 1.05 / (L + 0.05);
        if (Math.max(dark, white) >= 4.5) return { bg: 'hsl(' + (h % 360) + ',80%,' + Math.round(l * 100) + '%)', fg: dark >= white ? '#0c1118' : '#ffffff' };
      }
      return { bg: 'hsl(' + (h % 360) + ',80%,20%)', fg: '#ffffff' };
    }
    function draw(f) {
      host.innerHTML = '';
      ex.arr.forEach(function (v, idx) {
        var b = document.createElement('div'); b.className = 'box';
        var inRange = idx >= f.lo && idx <= f.hi;
        var shade = inRange && idx !== f.mid ? boxShade(200 + idx * 8) : null;
        b.style.background = idx === f.mid ? 'var(--yellow)' : inRange ? shade.bg : '#1e222b';
        b.style.color = idx === f.mid ? '#0c1118' : inRange ? shade.fg : '#9aa2b3';
        b.textContent = v; host.appendChild(b);
      });
    }
    build();
    var p = player(root, frames, draw, 'Press play or step. Each step cuts the search range in half.');
  });

})();




(function () {
  var C_CUR = '#ffd23f', C_DONE = '#2ee6c5', C_BAD = '#ff6b6b', C_OFF = '#1e222b', C_EDGE = '#6a63b0', C_HOT = '#ff5fb2', C_TREE = '#ff5fb2';
  var PAL = ['#2ee6c5', '#4dabff', '#ff5fb2', '#ffd23f', '#9d7bff'];
  var uid = 0, RAD = 21;  // node radius in drawing units: a node is 13% of the box width, and the box is 300 units wide

  function ekey(u, v, directed) { return directed ? u + '>' + v : [u, v].sort().join('-'); }

  // Draw a graph (300 x 260 units). Arrows stop at the node edge so they stay visible.
  function gviz(host, G) {
    var svgNS = 'http://www.w3.org/2000/svg';
    host.innerHTML = '';
    var box = document.createElement('div'); box.className = 'gbox';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 300 260'); svg.setAttribute('preserveAspectRatio', 'xMidYMid meet'); svg.setAttribute('class', 'gsvg');
    box.appendChild(svg);
    var edgeEls = {}, arrowEls = {}, nodeEls = {};
    function pos(id) { var n = G.nodes.filter(function (q) { return q.id === id; })[0]; return { x: n.x, y: n.y }; }
    var AL = 12, AW = 6; // arrowhead length and half-width, in drawing units
    G.edges.forEach(function (e) {
      var a = pos(e.u), b = pos(e.v), dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy) || 1;
      var ux = dx / L, uy = dy / L;
      var tipX = b.x - ux * RAD, tipY = b.y - uy * RAD;
      var baseX = tipX - ux * AL, baseY = tipY - uy * AL;
      var line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', a.x + ux * RAD); line.setAttribute('y1', a.y + uy * RAD);
      line.setAttribute('x2', G.directed ? baseX : tipX); line.setAttribute('y2', G.directed ? baseY : tipY);
      line.setAttribute('stroke', C_EDGE); line.setAttribute('stroke-width', '3');
      svg.appendChild(line);
      var k = ekey(e.u, e.v, G.directed);
      edgeEls[k] = line; if (!G.directed) edgeEls[ekey(e.v, e.u, false)] = line;
      if (G.directed) {
        var px = -uy * AW, py = ux * AW;
        var head = document.createElementNS(svgNS, 'polygon');
        head.setAttribute('points', tipX + ',' + tipY + ' ' + (baseX + px) + ',' + (baseY + py) + ' ' + (baseX - px) + ',' + (baseY - py));
        head.setAttribute('fill', C_EDGE);
        svg.appendChild(head); arrowEls[k] = head;
      }
      e._mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, w: e.w };
    });
    // weight labels on top, with a dark outline so the numbers stay readable
    G.edges.forEach(function (e) {
      if (e.w === undefined) return;
      var t = document.createElementNS(svgNS, 'text');
      t.setAttribute('x', e._mid.x); t.setAttribute('y', e._mid.y - 7); t.setAttribute('text-anchor', 'middle');
      t.setAttribute('font-size', '15'); t.setAttribute('font-weight', '900'); t.setAttribute('fill', '#ffffff');
      t.setAttribute('stroke', '#0f0b1f'); t.setAttribute('stroke-width', '4'); t.setAttribute('paint-order', 'stroke');
      t.textContent = e.w; svg.appendChild(t);
    });
    G.nodes.forEach(function (n) {
      var d = document.createElement('div'); d.className = 'gnode'; d.style.left = (n.x / 300 * 100) + '%'; d.style.top = (n.y / 260 * 100) + '%';
      d.textContent = n.id; box.appendChild(d); nodeEls[n.id] = d;
    });
    host.appendChild(box);
    return function draw(f) {
      Object.keys(nodeEls).forEach(function (id) {
        var s = (f.n && f.n[id]) || {};
        nodeEls[id].style.background = s.c || C_OFF;
        nodeEls[id].style.color = s.c ? '#0c1118' : '#ffffff';
        nodeEls[id].style.borderColor = s.c ? '#ffffff' : '#3b3370';
        nodeEls[id].textContent = s.t !== undefined ? s.t : id;
      });
      Object.keys(edgeEls).forEach(function (k) { edgeEls[k].setAttribute('stroke', C_EDGE); });
      Object.keys(arrowEls).forEach(function (k) { arrowEls[k].setAttribute('fill', C_EDGE); });
      Object.keys(f.e || {}).forEach(function (k) {
        if (edgeEls[k]) edgeEls[k].setAttribute('stroke', f.e[k]);
        if (arrowEls[k]) arrowEls[k].setAttribute('fill', f.e[k]);
      });
      if (f.table !== undefined) { var tb = host.parentNode.querySelector('.gtable'); if (tb) tb.innerHTML = f.table; }
    };
  }

  // Arcs: in a directed graph only u>v counts. In an undirected graph both ways count.
  function arcs(G) {
    if (G.directed) return G.edges.map(function (e) { return { u: e.u, v: e.v, w: e.w }; });
    var out = [];
    G.edges.forEach(function (e) { out.push({ u: e.u, v: e.v, w: e.w }); out.push({ u: e.v, v: e.u, w: e.w }); });
    return out;
  }

  function bellman(G) {
    var d = {}, out = [], ARCS = arcs(G), V = G.nodes.length;
    G.nodes.forEach(function (n) { d[n.id] = Infinity; }); d[G.start] = 0;
    function lab(id) { return id + ':' + (d[id] === Infinity ? '∞' : d[id]); }
    function snap(text, e, sound, cols) {
      var n = {}; G.nodes.forEach(function (x) { n[x.id] = { t: lab(x.id), c: (cols && cols[x.id]) || null }; });
      out.push({ n: n, e: e || {}, text: text, sound: sound });
    }
    snap('Start at ' + G.start + ': its distance is 0, every other node is ∞', {}, 'done', (function () { var c = {}; c[G.start] = C_DONE; return c; })());
    for (var i = 1; i < V; i++) {
      ARCS.forEach(function (e) {
        var k = ekey(e.u, e.v, true), cols = {}; cols[e.u] = C_CUR; cols[e.v] = C_HOT;
        var ed = {}; ed[k] = C_CUR;
        snap('Round ' + i + ': check ' + e.u + ' to ' + e.v + ' (weight ' + e.w + ')', ed, 'tick', cols);
        if (d[e.u] !== Infinity && d[e.u] + e.w < d[e.v]) {
          d[e.v] = d[e.u] + e.w;
          var c2 = {}; c2[e.v] = C_DONE; c2[e.u] = C_DONE;
          var ed2 = {}; ed2[k] = C_DONE;
          snap(e.v + ' improves to ' + d[e.v], ed2, 'done', c2);
        }
      });
    }
    var neg = ARCS.some(function (e) { return d[e.u] !== Infinity && d[e.u] + e.w < d[e.v]; });
    snap(neg ? 'Still improving after V − 1 rounds: there is a negative cycle.' : 'Done. These are the shortest distances from ' + G.start + '.', {}, neg ? 'swap' : 'done', {});
    return out;
  }

  function floyd(G) {
    var ids = G.nodes.map(function (n) { return n.id; }), INF = 1e9, dist = {}, out = [], ARCS = arcs(G);
    ids.forEach(function (i) { dist[i] = {}; ids.forEach(function (j) { dist[i][j] = i === j ? 0 : INF; }); });
    ARCS.forEach(function (e) { dist[e.u][e.v] = e.w; });
    function table() {
      var h = '<table><tr><th></th>' + ids.map(function (j) { return '<th>' + j + '</th>'; }).join('') + '</tr>';
      ids.forEach(function (i) { h += '<tr><th>' + i + '</th>' + ids.map(function (j) { var v = dist[i][j]; return '<td>' + (v >= INF ? '∞' : v) + '</td>'; }).join('') + '</tr>'; });
      return h + '</table>';
    }
    function snap(text, hot, sound) {
      var n = {}; ids.forEach(function (x) { n[x] = { c: x === hot ? C_CUR : null }; });
      out.push({ n: n, e: {}, text: text, sound: sound, table: table() });
    }
    snap('Start with the direct costs. ∞ means there is no direct edge.', null, 'done');
    ids.forEach(function (k) {
      snap('Try ' + k + ' as a stepping stone between every pair', k, 'tick');
      ids.forEach(function (i) { ids.forEach(function (j) {
        if (dist[i][k] < INF && dist[k][j] < INF && dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
          snap('Better route ' + i + ' to ' + j + ' through ' + k + ': cost ' + dist[i][j], k, 'done');
        }
      }); });
    });
    snap('Done: the table holds the shortest cost between every pair.', null, 'done');
    return out;
  }

  function kruskal(G) {
    var parent = {}, out = [], total = 0, tree = {}, visited = {};
    G.nodes.forEach(function (n) { parent[n.id] = n.id; });
    function find(x) { return parent[x] === x ? x : (parent[x] = find(parent[x])); }
    var edges = G.edges.slice().sort(function (a, b) { return a.w - b.w; });
    function nodes(hot) { var n = {}; G.nodes.forEach(function (x) { n[x.id] = { c: visited[x.id] ? C_DONE : (x.id === hot ? C_CUR : null) }; }); return n; }
    function snap(text, e, sound, hot) { out.push({ n: nodes(hot), e: e || {}, text: text, sound: sound }); }
    snap('Sort the edges from cheapest to most expensive', {}, 'tick');
    edges.forEach(function (e) {
      var k = ekey(e.u, e.v, false), ed = {}; ed[k] = C_CUR;
      snap('Check ' + e.u + '-' + e.v + ' (cost ' + e.w + ')', ed, 'tick', e.u);
      if (find(e.u) !== find(e.v)) {
        parent[find(e.u)] = find(e.v); total += e.w; tree[k] = C_TREE; visited[e.u] = true; visited[e.v] = true;
        var o = {}; o[k] = C_TREE; snap('Different groups, so keep it. Total: ' + total, o, 'done', e.v);
      } else {
        var r = {}; r[k] = C_BAD; snap('Same group already, so it would make a cycle. Skip it.', r, 'swap', e.u);
      }
    });
    snap('Done. Minimum spanning tree cost: ' + total, JSON.parse(JSON.stringify(tree)), 'done', null);
    return out;
  }

  function prim(G) {
    var inTree = {}, out = [], total = 0, tree = {};
    inTree[G.start] = true;
    function nodes(extra) { var n = {}; G.nodes.forEach(function (x) { n[x.id] = { c: inTree[x.id] ? C_DONE : null }; }); if (extra) extra.forEach(function (id) { n[id] = { c: C_CUR }; }); return n; }
    out.push({ n: nodes(), e: {}, text: 'Start the tree at ' + G.start, sound: 'done' });
    while (Object.keys(inTree).length < G.nodes.length) {
      var best = null;
      G.edges.forEach(function (e) { var a = inTree[e.u], b = inTree[e.v]; if (a !== b && (best === null || e.w < best.w)) best = e; });
      if (!best) break;
      var newNode = inTree[best.u] ? best.v : best.u, k = ekey(best.u, best.v, false);
      var cand = {}; cand[k] = C_CUR;
      out.push({ n: nodes([best.u, best.v]), e: cand, text: 'Cheapest edge out of the tree: ' + best.u + '-' + best.v + ' (' + best.w + ')', sound: 'tick' });
      inTree[newNode] = true; total += best.w; tree[k] = C_TREE;
      out.push({ n: nodes(), e: JSON.parse(JSON.stringify(tree)), text: 'Add ' + newNode + '. Total so far: ' + total, sound: 'done' });
    }
    out.push({ n: nodes(), e: JSON.parse(JSON.stringify(tree)), text: 'Done. Minimum spanning tree cost: ' + total, sound: 'done' });
    return out;
  }

  function topo(G) {
    var indeg = {}, adj = {}, out = [], order = [], ARCS = arcs(G);
    G.nodes.forEach(function (n) { indeg[n.id] = 0; adj[n.id] = []; });
    ARCS.forEach(function (e) { indeg[e.v]++; adj[e.u].push(e.v); });
    var queue = G.nodes.filter(function (n) { return indeg[n.id] === 0; }).map(function (n) { return n.id; });
    function snap(text, hot, sound) {
      var n = {}; G.nodes.forEach(function (x) { var c = null; if (order.indexOf(x.id) > -1) c = C_DONE; if (x.id === hot) c = C_CUR; n[x.id] = { c: c, t: x.id + ' (' + indeg[x.id] + ')' }; });
      out.push({ n: n, e: {}, text: text, sound: sound });
    }
    snap('Each node shows how many arrows point into it, in brackets.', null, 'done');
    while (queue.length) {
      var cur = queue.shift(); order.push(cur);
      snap('Take ' + cur + ' (no prerequisites left). Add it to the order.', cur, 'tick');
      adj[cur].forEach(function (v) { indeg[v]--; if (indeg[v] === 0) { queue.push(v); snap(v + ' has no prerequisites left, so it joins the queue.', null, 'swap'); } });
    }
    snap(order.length < G.nodes.length ? 'Some nodes are left over: there is a cycle, so no order exists.' : 'Order: ' + order.join(' → '), null, 'done');
    return out;
  }

  function kosaraju(G) {
    var ARCS = arcs(G), adj = {}, radj = {}, out = [], visited = {}, finish = [], comp = {}, count = 0;
    G.nodes.forEach(function (n) { adj[n.id] = []; radj[n.id] = []; });
    ARCS.forEach(function (e) { adj[e.u].push(e.v); radj[e.v].push(e.u); });
    function dfs1(u) { visited[u] = true; adj[u].forEach(function (v) { if (!visited[v]) dfs1(v); }); finish.push(u); var n = {}; n[u] = { c: C_DONE }; out.push({ n: n, e: {}, text: 'Finished ' + u + ' (first pass)', sound: 'tick' }); }
    G.nodes.forEach(function (n) { if (!visited[n.id]) dfs1(n.id); });
    out.push({ n: {}, e: {}, text: 'Now reverse every arrow and go in reverse finish order', sound: 'done' });
    visited = {};
    function dfs2(u, c) { visited[u] = true; comp[u] = c; radj[u].forEach(function (v) { if (!visited[v]) dfs2(v, c); }); }
    finish.slice().reverse().forEach(function (u) {
      if (visited[u]) return;
      count++; dfs2(u, count - 1);
      var n = {}; Object.keys(comp).forEach(function (x) { n[x] = { c: PAL[comp[x] % PAL.length] }; });
      out.push({ n: n, e: {}, text: 'Group ' + count + ': ' + Object.keys(comp).filter(function (x) { return comp[x] === count - 1; }).join(', '), sound: 'done' });
    });
    return out;
  }

  function pagerank(G) {
    var N = G.nodes.length, d = 0.85, rank = {}, out = [], outdeg = {}, ARCS = arcs(G);
    G.nodes.forEach(function (n) { rank[n.id] = 1 / N; outdeg[n.id] = 0; });
    ARCS.forEach(function (e) { outdeg[e.u]++; });
    function snap(text, sound) {
      var mx = Math.max.apply(null, G.nodes.map(function (n) { return rank[n.id]; })), n = {};
      G.nodes.forEach(function (x) { n[x.id] = { t: x.id + ' ' + rank[x.id].toFixed(2), c: rank[x.id] === mx ? C_CUR : null }; });
      out.push({ n: n, e: {}, text: text, sound: sound });
    }
    snap('Every page starts with the same rank', 'done');
    for (var r = 1; r <= 4; r++) {
      var next = {};
      G.nodes.forEach(function (x) { next[x.id] = (1 - d) / N; });
      ARCS.forEach(function (e) { next[e.v] += d * rank[e.u] / outdeg[e.u]; });
      rank = next;
      snap('Round ' + r + ': each page shares its rank with the pages it links to', 'tick');
    }
    snap('The highest rank (yellow) is the most important page here.', 'done');
    return out;
  }

  // Examples ---------------------------------------------------------------
  var P = { A: [40, 50], B: [150, 40], C: [260, 60], D: [80, 200], E: [220, 200] };
  var POS4 = { A: [60, 50], B: [240, 50], C: [60, 200], D: [240, 200] };
  function nodesFor(ids, pos) { return ids.map(function (id) { return { id: id, x: pos[id][0], y: pos[id][1] }; }); }
  var EX = {
    bellman: [
      { directed: true, start: 'A', nodes: nodesFor(['A','B','C','D','E'], P), edges: [{u:'A',v:'B',w:4},{u:'A',v:'D',w:5},{u:'B',v:'C',w:3},{u:'D',v:'B',w:-2},{u:'D',v:'E',w:3},{u:'E',v:'C',w:1}] }
    ],
    floyd: [
      { directed: true, nodes: nodesFor(['A','B','C','D'], POS4), edges: [{u:'A',v:'B',w:3},{u:'B',v:'C',w:1},{u:'C',v:'D',w:2},{u:'A',v:'C',w:7},{u:'D',v:'A',w:4}] }
    ],
    kruskal: [
      { directed: false, nodes: nodesFor(['A','B','C','D','E'], P), edges: [{u:'A',v:'B',w:1},{u:'B',v:'C',w:2},{u:'A',v:'C',w:3},{u:'C',v:'D',w:4},{u:'D',v:'E',w:2},{u:'B',v:'D',w:5},{u:'C',v:'E',w:6}] }
    ],
    prim: [
      { directed: false, start: 'A', nodes: nodesFor(['A','B','C','D','E'], P), edges: [{u:'A',v:'B',w:1},{u:'B',v:'C',w:2},{u:'A',v:'C',w:3},{u:'C',v:'D',w:4},{u:'D',v:'E',w:2},{u:'B',v:'D',w:5},{u:'C',v:'E',w:6}] }
    ],
    topo: [
      { directed: true, nodes: nodesFor(['A','B','C','D','E'], P), edges: [{u:'A',v:'B'},{u:'A',v:'C'},{u:'B',v:'D'},{u:'C',v:'E'},{u:'D',v:'E'}] }
    ],
    kosaraju: [
      { directed: true, nodes: nodesFor(['A','B','C','D','E'], P), edges: [{u:'A',v:'B'},{u:'B',v:'C'},{u:'C',v:'A'},{u:'C',v:'D'},{u:'D',v:'E'},{u:'E',v:'D'}] }
    ],
    pagerank: [
      { directed: true, nodes: nodesFor(['A','B','C','D'], POS4), edges: [{u:'A',v:'B'},{u:'A',v:'C'},{u:'B',v:'C'},{u:'C',v:'A'},{u:'D',v:'C'}] }
    ]
  };
  var GEN = { bellman: bellman, floyd: floyd, kruskal: kruskal, prim: prim, topo: topo, kosaraju: kosaraju, pagerank: pagerank };

  document.querySelectorAll('[data-graph]').forEach(function (root) {
    var kind = root.getAttribute('data-graph'), spec = EX[kind][0];
    var host = root.querySelector('.gwrap'), status = root.querySelector('.status');
    var togg = root.querySelector('[data-toggle]');
    var frames = [], draw = null, timer = null, k = 0;
    var directed = null; // null = as in the example
    function label() { if (togg) togg.textContent = directedNow() ? 'Show as undirected' : 'Show as directed'; }
    function directedNow() { return directed === null ? spec.directed : directed; }
    function build() {
      var G = JSON.parse(JSON.stringify(spec));
      G.directed = directedNow();
      G.start = G.start || G.nodes[0].id;
      frames = GEN[kind](G);
      draw = gviz(host, G);
      if (!host.parentNode.querySelector('.gtable')) { var tb = document.createElement('div'); tb.className = 'gtable'; host.parentNode.insertBefore(tb, host.nextSibling); }
      k = 0; draw({ n: {}, e: {} }); status.textContent = 'Press play or step through one change at a time.'; label();
    }
    function show(i) { var f = frames[i]; draw(f); status.textContent = f.text; if (f.sound && window.__sfx) window.__sfx[f.sound](); }
    build();
    root.querySelector('[data-play]').addEventListener('click', function () {
      if (timer) { clearInterval(timer); timer = null; this.textContent = '▶ Play'; return; }
      if (k >= frames.length) k = 0;
      this.textContent = '⏸ Pause';
      var btn = this;
      timer = setInterval(function () { show(k); k++; if (k >= frames.length) { clearInterval(timer); timer = null; btn.textContent = '▶ Play'; } }, 650);
    });
    root.querySelector('[data-step]').addEventListener('click', function () { if (timer) { clearInterval(timer); timer = null; root.querySelector('[data-play]').textContent = '▶ Play'; } if (k < frames.length) { show(k); k++; } else status.textContent = 'Finished. Press reset to go again.'; });
    root.querySelector('[data-reset]').addEventListener('click', function () { if (timer) { clearInterval(timer); timer = null; root.querySelector('[data-play]').textContent = '▶ Play'; } build(); });
    if (togg) togg.addEventListener('click', function () { directed = !directedNow(); build(); });
  });
})();




| Operator | Short Description | Category | Subcategory |
| :--- | :--- | :--- | :--- |
| `$eq` / `$ne` | Equal / Not equal | **Query** | Comparison & Logical |
| `$gt` / `$gte` | Greater than / Greater than or equal | **Query** | Comparison & Logical |
| `$lt` / `$lte` | Less than / Less than or equal | **Query** | Comparison & Logical |
| `$in` / `$nin` | Matches any / none of the values in an array | **Query** | Comparison & Logical |
| `$and` / `$or` | Combines multiple query conditions | **Query** | Comparison & Logical |
| `$not` | Inverts the effect of a query expression | **Query** | Comparison & Logical |
| `$exists` | Checks if a field exists (even if `null`) | **Query** | Element, Evaluation & Array |
| `$type` | Matches fields of a specific BSON type | **Query** | Element, Evaluation & Array |
| `$regex` | Pattern matching (use carefully for index performance) | **Query** | Element, Evaluation & Array |
| `$all` | Matches arrays containing *all* specified elements | **Query** | Element, Evaluation & Array |
| `$elemMatch` | Matches if *at least one* array element satisfies all criteria | **Query** | Element, Evaluation & Array |
| `$size` | Matches arrays with an exact number of elements | **Query** | Element, Evaluation & Array |
| `$set` | Sets or replaces the value of a field | **Update** | Field Updates |
| `$unset` | Removes a field completely | **Update** | Field Updates |
| `$inc` | Increments or decrements a numeric field atomically | **Update** | Field Updates |
| `$setOnInsert` | Sets fields *only* when an `upsert: true` results in a new document insert | **Update** | Field Updates |
| `$min` / `$max` | Updates a field only if the new value is smaller/larger than the current value | **Update** | Field Updates |
| `$push` | Appends an item to an array (often paired with `$each` or `$slice`) | **Update** | Array Updates |
| `$addToSet` | Appends an item to an array *only if it doesn't already exist* | **Update** | Array Updates |
| `$pull` | Removes all array elements that match a specified condition | **Update** | Array Updates |
| `$` | Updates the *first* array element that matches the query condition | **Update** | Array Updates |
| `$[]` | Updates *all* elements in an array | **Update** | Array Updates |
| `$match` | Filters documents (place early to use indexes) | **Aggregation** | Pipeline Stages |
| `$project` | Reshapes documents (include/exclude fields, rename keys, compute fields) | **Aggregation** | Pipeline Stages |
| `$group` | Groups documents by `_id` to calculate totals, counts, or averages | **Aggregation** | Pipeline Stages |
| `$lookup` | Performs a left outer join with another collection | **Aggregation** | Pipeline Stages |
| `$unwind` | Deconstructs an array field, outputting one document per element | **Aggregation** | Pipeline Stages |
| `$sort` / `$skip` / `$limit` | Orders and paginates results | **Aggregation** | Pipeline Stages |
| `$facet` | Runs multiple independent aggregation pipelines in parallel | **Aggregation** | Pipeline Stages |
| `$sum` / `$avg` / `$min` / `$max` | Standard math accumulators used in `$group` | **Aggregation** | Accumulators & Expressions |
| `$cond` | Ternary `if-then-else` logic | **Aggregation** | Accumulators & Expressions |
| `$ifNull` | Provides a fallback value if a field is `null` or missing | **Aggregation** | Accumulators & Expressions |
| `$concat` / `$toLower` / `$dateToString` | Common string and date formatting expressions | **Aggregation** | Accumulators & Expressions |

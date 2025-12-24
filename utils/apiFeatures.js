class ApiFeatures {
  //                         req.query
  constructor(mongooseQuery, queryString) {
    this.mongooseQuery = mongooseQuery;
    this.queryString = queryString;
  }

  filter() {
    // not all fields but  such as less than ....
    // ex   ?  ratingAverage[gte]=4&price[gte]=50.... we write this as param
    //but queryStringObj on console.log equal {ratingAverage:{gte:4},price:{gte:50}} error
    //i need this form {ratingAverage:{$gte:4},price:{$gte:50}} as  mogose understand this
    //.              .

    // eslint-disable-next-line node/no-unsupported-features/es-syntax
    const queryStringObj = { ...this.queryString }; //if a change   b doesnt change (nota=b(change b))///qureyString is object key->value
    const excludesFields = ["page", "sort", "limit", "fields"]; //you dont need to filter these as they reserved in other..
    excludesFields.forEach((field) => delete queryStringObj[field]);
    //now queryStringObj dont have page.....
    // Apply filtration using [gte, gt, lte, lt]
    let queryStr = JSON.stringify(queryStringObj); //convert to string
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`); //b before and after   g even if there is more than one

    this.mongooseQuery = this.mongooseQuery.find(JSON.parse(queryStr)); //convert to object  once again

    return this; //to chain in another function
  }

  sort() {
    //list (All) field sort by fields
    //sort=price =>assen  ... to desc sort=-price
    //   ex ..... ?sort=-price,sold
    // console.log(req.query.sort)=-price,sold
    //but .sort("-price sold")
    //i need this form = -price sold         as  mogose understand this
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(",").join(" "); //to string("-price sold")
      this.mongooseQuery = this.mongooseQuery.sort(sortBy);
    } else {
      this.mongooseQuery = this.mongooseQuery.sort("-createAt"); // from newest
    }
    return this;
  }

  limitFields() {
    //only some fields such as website ....?fields=tittle,ratingAverage,imagageCover,price
    // console.log(req.query.fields)=tittle,ratingAverage,imagageCover,price
    //but .select in form ("tittle ratingAverage imagageCover price")
    //i need this form =tittle ratingAverage imagageCover price      as  mogose understand this
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(",").join(" ");
      this.mongooseQuery = this.mongooseQuery.select(fields);
    } else {
      this.mongooseQuery = this.mongooseQuery.select("-__v");
    }
    return this;
  }

  search(modelName) {
    //search any keyword if it exist in any field in seach bar
    //                ex : ....?keyword=....
    if (this.queryString.keyword) {
      let query = {};
      if (modelName === "Products") {
        query.$or = [
          { title: { $regex: this.queryString.keyword, $options: "i" } },
          { description: { $regex: this.queryString.keyword, $options: "i" } },
        ]; //$or operator used when i search any keyword if it exist in any field( more than one field)       i caseinsensitive
      } else {
        query = { name: { $regex: this.queryString.keyword, $options: "i" } }; //one field doesnt use $or
      }

      this.mongooseQuery = this.mongooseQuery.find(query);
    }
    return this;
  }

  paginate(countDocuments) {
    //num of products in website page
    const page = this.queryString.page * 1 || 1;
    const limit = this.queryString.limit * 1 || 50;
    const skip = (page - 1) * limit;
    const endIndex = page * limit;

    // Pagination result
    const pagination = {};
    pagination.currentPage = page;
    pagination.limit = limit;
    pagination.numberOfPages = Math.ceil(countDocuments / limit);

    // next page
    if (endIndex < countDocuments) {
      pagination.next = page + 1;
    }
    if (skip > 0) {
      pagination.prev = page - 1;
    }
    this.mongooseQuery = this.mongooseQuery.skip(skip).limit(limit);

    this.paginationResult = pagination; //add new prpoerty to ApiFeatures object
    return this;
  }
}

module.exports = ApiFeatures;

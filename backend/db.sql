CREATE DATABASE SIMS;
use SIMS;

CREATE table Spare_Part(
    id int AUTO_INCREMENT primary key,
    name varchar(200),
    category varchar(200),
    Quantity varchar(100),
    unitprice int(100),
    totalprice int (50) 
)

CREATE table Stock_in(
  id int AUTO_INCREMENT primary key,
  StockinQuantity int(100),
  StockinDate date,
)

 CREATE table Stock_out(
StockoutQuantity int(100),
stockoutUnitPrice  int(200),
stockouttotalprice int(200),
stockoutDate date
);
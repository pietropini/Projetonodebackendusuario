drop database db_sistema_web;
create database db_sistema_web;
use db_sistema_web;
create table tbusuarios(
    id int not null auto_increment,
    nome varchar(100) not null,
    email varchar(100) not null unique,
    primary key(id));

insert into tbusuarios (nome,email)values
('maria joaquina','mariajoaquina@gmail.com');
insert into tbusuarios (nome,email)values
('cirilo braga','cirilobraga@gmail.com');
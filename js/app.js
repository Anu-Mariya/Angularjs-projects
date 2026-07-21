console.log("app.js loaded");

var app = angular.module("campus360", []);

app.controller("dashboardcontroller", function ($scope) {
    console.log("Dashboard controller loaded");

    $scope.collegename = "FISAT";
    $scope.totalStudents = 1200;
    $scope.totalFaculty = 85;
    console.log("dashbaord controller loaded");

    $scope.students = [
        "Anu","John","Riya","Akhil"
    ];

    $scope.addStudent = function () {
        $scope.totalStudents++;
        ``
    };
});
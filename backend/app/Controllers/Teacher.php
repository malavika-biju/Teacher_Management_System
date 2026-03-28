<?php

namespace App\Controllers;

use App\Models\UserModel;
use App\Models\TeacherModel;
use CodeIgniter\RESTful\ResourceController;
use Exception;

class Teacher extends ResourceController
{
    /**
     * Create a single POST API to push data into both tables.
     * 
     * @return mixed
     */
    public function createTeacher()
    {
        $rules = [
            'email'           => 'required|valid_email|is_unique[auth_user.email]',
            'password'        => 'required|min_length[6]',
            'first_name'      => 'required',
            'last_name'       => 'required',
            'university_name' => 'required',
            'gender'          => 'required',
            'year_joined'     => 'required|exact_length[4]|numeric',
        ];

        if (!$this->validate($rules)) {
            return $this->fail($this->validator->getErrors());
        }

        $db = \Config\Database::connect();
        $db->transStart();

        try {
            $userModel = new UserModel();
            $userData = [
                'email'      => $this->request->getVar('email'),
                'password'   => $this->request->getVar('password'),
                'first_name' => $this->request->getVar('first_name'),
                'last_name'  => $this->request->getVar('last_name'),
            ];
            $userModel->insert($userData);
            $userId = $userModel->getInsertID();

            $teacherModel = new TeacherModel();
            $teacherData = [
                'user_id'         => $userId,
                'university_name' => $this->request->getVar('university_name'),
                'gender'          => $this->request->getVar('gender'),
                'year_joined'     => $this->request->getVar('year_joined'),
            ];
            $teacherModel->insert($teacherData);

            $db->transComplete();

            if ($db->transStatus() === false) {
                return $this->fail('Failed to create teacher and user records');
            }

            return $this->respondCreated(['message' => 'Teacher and User created successfully', 'user_id' => $userId]);

        } catch (Exception $e) {
            $db->transRollback();
            return $this->fail('An error occurred: ' . $e->getMessage());
        }
    }

    /**
     * @return mixed
     */
    public function getTeachers()
    {
        $model = new TeacherModel();
        $data = $model->getTeachersWithUser();
        return $this->respond($data);
    }

    /**
     * @return mixed
     */
    public function getUsers()
    {
        $model = new UserModel();
        $data = $model->findAll();
        // Remove passwords from response
        foreach ($data as &$user) {
            unset($user['password']);
        }
        return $this->respond($data);
    }
}

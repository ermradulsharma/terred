'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { loggedInAdminAction } from '../redux/slices/AdminsSlice';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useAppDispatch } from '@/redux/config';
function ProtectedRoute(WrappedComponent: any) {
  const Wrapper = (props: any) => {
    const router = useRouter();
    const [loading, setLoading] = useState<boolean>(true);
    const dispatch = useAppDispatch();

    const AddminProfileTriggerHandler = async (
      token: string,
      adminFlag: boolean,
    ) => {
      try {
        console.log(token, 'token');
        let apiEndpoint = adminFlag
          ? 'getSuperAdminHandler'
          : 'get-admin-handler';
        let user: any = await axios.get(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/admins/${apiEndpoint}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        console.log(user, 'user');
        dispatch(loggedInAdminAction(user.data));
      } catch (err: any) {
        console.log(err, 'err');
      }
    };

    useEffect(() => {
      const token = Cookies.get('adminAuth');
      const superAdmintoken = Cookies.get('superAdminToken');
      let Finaltoken = superAdmintoken ? superAdmintoken : token;
      if (!Finaltoken) {
        console.log('functoin called');
        router.push('/dashboard/Admin-login');
      } else {
        AddminProfileTriggerHandler(Finaltoken, superAdmintoken ? true : false);
        setLoading(false);
      }
    }, [router]);

    if (loading) {
      return (
        <div
          style={{
            background: '#FFF',
            zIndex: 1111,
            alignItems: 'center',
            display: 'flex',
            height: '100vh',
            width: '-webkit-fill-available',
            justifyContent: 'center',
          }}
        >
          Loading....
        </div>
      );
    } else {
      return <WrappedComponent {...props} />;
    }
  };

  return Wrapper;
}

export default ProtectedRoute;

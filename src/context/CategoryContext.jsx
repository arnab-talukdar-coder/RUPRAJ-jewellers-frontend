import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import apiClient from '../api/apiClient';

const CategoryContext = createContext(null);

// Flatten a tree of categories into a single array with level info
export const flattenCategories = (tree) => {
    const result = [];
    const traverse = (nodes, level = 0) => {
        nodes.forEach(node => {
            result.push({ ...node, level });
            if (node.children?.length) traverse(node.children, level + 1);
        });
    };
    traverse(tree);
    return result;
};

export const CategoryProvider = ({ children }) => {
    const [categoryTree, setCategoryTree] = useState([]);   // nested tree
    const [allCategories, setAllCategories] = useState([]); // flat list (all levels)
    const [loading, setLoading] = useState(true);

    const fetchCategories = useCallback(async () => {
        try {
            setLoading(true);
            const res = await apiClient.get(`/categories?tree=true&_t=${Date.now()}`);
            const data = res?.data;
            const tree = Array.isArray(data) ? data 
                       : Array.isArray(data?.data) ? data.data 
                       : Array.isArray(data?.categories) ? data.categories 
                       : [];
            setCategoryTree(tree);
            setAllCategories(flattenCategories(tree));
        } catch (err) {
            console.error('Failed to load categories:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    return (
        <CategoryContext.Provider value={{ categoryTree, allCategories, loading, fetchCategories }}>
            {children}
        </CategoryContext.Provider>
    );
};

export const useCategories = () => {
    const ctx = useContext(CategoryContext);
    if (!ctx) throw new Error('useCategories must be used inside CategoryProvider');
    return ctx;
};

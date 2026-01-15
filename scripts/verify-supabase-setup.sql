-- Verification Script for Supabase Setup
-- Run this in the Supabase SQL Editor to verify your setup

-- ============================================================================
-- 1. Verify all tables exist
-- ============================================================================
SELECT 
    'Tables Check' as check_type,
    COUNT(*) as count,
    CASE 
        WHEN COUNT(*) = 4 THEN '✓ PASS'
        ELSE '✗ FAIL - Expected 4 tables'
    END as status
FROM information_schema.tables
WHERE table_schema = 'public'
    AND table_name IN ('pets', 'favorites', 'applications', 'messages');

-- ============================================================================
-- 2. Verify pets table structure
-- ============================================================================
SELECT 
    'Pets Table Columns' as check_type,
    COUNT(*) as count,
    CASE 
        WHEN COUNT(*) = 18 THEN '✓ PASS'
        ELSE '✗ FAIL - Expected 18 columns'
    END as status
FROM information_schema.columns
WHERE table_schema = 'public'
    AND table_name = 'pets';

-- ============================================================================
-- 3. Verify favorites table structure
-- ============================================================================
SELECT 
    'Favorites Table Columns' as check_type,
    COUNT(*) as count,
    CASE 
        WHEN COUNT(*) = 4 THEN '✓ PASS'
        ELSE '✗ FAIL - Expected 4 columns'
    END as status
FROM information_schema.columns
WHERE table_schema = 'public'
    AND table_name = 'favorites';

-- ============================================================================
-- 4. Verify applications table structure
-- ============================================================================
SELECT 
    'Applications Table Columns' as check_type,
    COUNT(*) as count,
    CASE 
        WHEN COUNT(*) = 8 THEN '✓ PASS'
        ELSE '✗ FAIL - Expected 8 columns'
    END as status
FROM information_schema.columns
WHERE table_schema = 'public'
    AND table_name = 'applications';

-- ============================================================================
-- 5. Verify messages table structure
-- ============================================================================
SELECT 
    'Messages Table Columns' as check_type,
    COUNT(*) as count,
    CASE 
        WHEN COUNT(*) = 7 THEN '✓ PASS'
        ELSE '✗ FAIL - Expected 7 columns'
    END as status
FROM information_schema.columns
WHERE table_schema = 'public'
    AND table_name = 'messages';

-- ============================================================================
-- 6. Verify indexes
-- ============================================================================
SELECT 
    'Indexes Check' as check_type,
    COUNT(*) as count,
    CASE 
        WHEN COUNT(*) >= 9 THEN '✓ PASS'
        ELSE '✗ FAIL - Expected at least 9 indexes'
    END as status
FROM pg_indexes
WHERE schemaname = 'public'
    AND tablename IN ('pets', 'favorites', 'applications', 'messages')
    AND indexname LIKE 'idx_%';

-- ============================================================================
-- 7. Verify foreign key constraints
-- ============================================================================
SELECT 
    'Foreign Keys Check' as check_type,
    COUNT(*) as count,
    CASE 
        WHEN COUNT(*) = 2 THEN '✓ PASS'
        ELSE '✗ FAIL - Expected 2 foreign keys'
    END as status
FROM information_schema.table_constraints
WHERE constraint_type = 'FOREIGN KEY'
    AND table_schema = 'public'
    AND table_name IN ('favorites', 'applications');

-- ============================================================================
-- 8. Verify unique constraints
-- ============================================================================
SELECT 
    'Unique Constraints Check' as check_type,
    COUNT(*) as count,
    CASE 
        WHEN COUNT(*) >= 1 THEN '✓ PASS'
        ELSE '✗ FAIL - Expected at least 1 unique constraint'
    END as status
FROM information_schema.table_constraints
WHERE constraint_type = 'UNIQUE'
    AND table_schema = 'public'
    AND table_name = 'favorites';

-- ============================================================================
-- 9. Verify check constraints
-- ============================================================================
SELECT 
    'Check Constraints' as check_type,
    COUNT(*) as count,
    CASE 
        WHEN COUNT(*) >= 4 THEN '✓ PASS'
        ELSE '✗ FAIL - Expected at least 4 check constraints'
    END as status
FROM information_schema.check_constraints
WHERE constraint_schema = 'public';

-- ============================================================================
-- 10. Verify RLS is enabled
-- ============================================================================
SELECT 
    'RLS Enabled Check' as check_type,
    COUNT(*) as count,
    CASE 
        WHEN COUNT(*) = 4 THEN '✓ PASS'
        ELSE '✗ FAIL - Expected RLS on 4 tables'
    END as status
FROM pg_tables
WHERE schemaname = 'public'
    AND tablename IN ('pets', 'favorites', 'applications', 'messages')
    AND rowsecurity = true;

-- ============================================================================
-- 11. List all indexes (for detailed review)
-- ============================================================================
SELECT
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
    AND tablename IN ('pets', 'favorites', 'applications', 'messages')
ORDER BY tablename, indexname;

-- ============================================================================
-- 12. List all foreign keys (for detailed review)
-- ============================================================================
SELECT
    tc.table_name,
    kcu.column_name,
    ccu.table_name AS foreign_table_name,
    ccu.column_name AS foreign_column_name,
    rc.delete_rule
FROM information_schema.table_constraints AS tc
JOIN information_schema.key_column_usage AS kcu
    ON tc.constraint_name = kcu.constraint_name
    AND tc.table_schema = kcu.table_schema
JOIN information_schema.constraint_column_usage AS ccu
    ON ccu.constraint_name = tc.constraint_name
    AND ccu.table_schema = tc.table_schema
JOIN information_schema.referential_constraints AS rc
    ON rc.constraint_name = tc.constraint_name
WHERE tc.constraint_type = 'FOREIGN KEY'
    AND tc.table_schema = 'public'
    AND tc.table_name IN ('favorites', 'applications');

-- ============================================================================
-- Summary
-- ============================================================================
SELECT 
    '=== SETUP VERIFICATION COMPLETE ===' as message,
    'Review the results above. All checks should show ✓ PASS' as instruction;
